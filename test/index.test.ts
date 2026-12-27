import { readFileSync } from "node:fs";
import { join } from "node:path";
import { App, Stack } from "aws-cdk-lib";
import { Template } from "aws-cdk-lib/assertions";
import { describe, expect, it } from "vitest";
import { CodebuildHostedGitHubActionsRunner, type CodebuildHostedGitHubActionsRunnerProps } from "../src";

const tokenSecretArn = "arn:aws:secretsmanager:eu-west-1:123456789012:secret:github-token-AbCdEf";

function synth(props: Partial<CodebuildHostedGitHubActionsRunnerProps> = {}) {
    const stack = new Stack(new App(), "TestStack");
    const runner = new CodebuildHostedGitHubActionsRunner(stack, "Runner", {
        repositoryName: "my-repo",
        repositoryOwner: "my-owner",
        ...props,
    });
    return { runner, template: Template.fromStack(stack) };
}

describe("CodebuildHostedGitHubActionsRunner", () => {
    describe("project name", () => {
        it("defaults to the repository owner and name", () => {
            const { template } = synth();

            template.resourceCountIs("AWS::CodeBuild::Project", 1);
            template.hasResourceProperties("AWS::CodeBuild::Project", { Name: "my-owner-my-repo" });
        });

        it("uses codeBuildProjectName when given", () => {
            const { template } = synth({ codeBuildProjectName: "custom-name" });

            template.hasResourceProperties("AWS::CodeBuild::Project", { Name: "custom-name" });
            template.resourcePropertiesCountIs("AWS::CodeBuild::Project", { Name: "my-owner-my-repo" }, 0);
        });
    });

    describe("source", () => {
        it("uses the GitHub repository", () => {
            const { template } = synth();

            template.hasResourceProperties("AWS::CodeBuild::Project", {
                Source: {
                    Location: "https://github.com/my-owner/my-repo.git",
                    Type: "GITHUB",
                },
            });
        });

        it("exposes the project", () => {
            const { runner } = synth();

            expect(runner.project.projectName).toBeDefined();
        });
    });

    describe("webhook", () => {
        it("is enabled and filters on WORKFLOW_JOB_QUEUED", () => {
            const { template } = synth();

            template.hasResourceProperties("AWS::CodeBuild::Project", {
                Triggers: {
                    FilterGroups: [[{ Pattern: "WORKFLOW_JOB_QUEUED", Type: "EVENT" }]],
                    Webhook: true,
                },
            });
        });
    });

    describe("source credentials", () => {
        it("are created from the secret when tokenSecretArn is given", () => {
            const { template } = synth({ tokenSecretArn });

            template.resourceCountIs("AWS::CodeBuild::SourceCredential", 1);
            template.hasResourceProperties("AWS::CodeBuild::SourceCredential", {
                AuthType: "PERSONAL_ACCESS_TOKEN",
                ServerType: "GITHUB",
                Token: `{{resolve:secretsmanager:${tokenSecretArn}:SecretString:::}}`,
            });
        });

        it("are absent without tokenSecretArn", () => {
            const { template } = synth();

            template.resourceCountIs("AWS::CodeBuild::SourceCredential", 0);
        });
    });

    describe("README example", () => {
        it("synthesises with the placeholder from the README", () => {
            const readme = readFileSync(join(__dirname, "..", "README.md"), "utf8");
            const example = readme.match(/new CodebuildHostedGitHubActionsRunner\(this, [\s\S]*?\}\);/)?.[0] ?? "";
            const value = (name: string) => example.match(new RegExp(`${name}: '([^']+)'`))?.[1] ?? "";

            const { template } = synth({
                repositoryName: value("repositoryName"),
                repositoryOwner: value("repositoryOwner"),
                tokenSecretArn: value("tokenSecretArn"),
            });

            template.hasResourceProperties("AWS::CodeBuild::Project", { Name: "myorg-myrepo" });
            template.resourceCountIs("AWS::CodeBuild::SourceCredential", 1);
        });
    });
});
