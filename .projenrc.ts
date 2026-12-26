import { AwsCdkConstructLibraryProject, defaults } from "@nikovirtala/projen-constructs";
import { javascript } from "projen";

const project = new AwsCdkConstructLibraryProject({
    author: defaults.author,
    authorAddress: defaults.authorAddress,
    catalog: {
        announce: true,
        twitter: "nikovirtala",
    },
    cdkVersion: "2.221.1",
    constructsVersion: "10.5.1",
    defaultReleaseBranch: "main",
    description: "A construct to create an AWS CodeBuild project that can be used to run GitHub Actions workflows",
    devDeps: ["@mrgrain/cdk-esbuild", "@nikovirtala/projen-constructs"],
    /*
     * The library applies its jsii default (which follows its TypeScript version) to JsiiProject
     * only, so AwsCdkConstructLibraryProject would fall back to projen's own.
     */
    jsiiVersion: defaults.jsiiVersion,
    keywords: ["aws", "aws-cdk", "awscdk", "cdk", "codebuild", "gha", "github", "github-actions", "runner"],
    license: "MIT",
    majorVersion: 1,
    /*
     * `minNodeVersion` becomes `engines.node` in the published package. AWS CDK supports Node.js 22
     * and 24, so the package accepts 22 and later. The build and CI run on the library's Node.js
     * (`workflowNodeVersion`), which is also what the release job needs for trusted publishing.
     * https://docs.aws.amazon.com/cdk/v2/guide/node-versions.html
     */
    minNodeVersion: "22.0.0",
    miseOptions: { nodeVersion: defaults.minNodeVersion },
    name: "@nikovirtala/cdk-codebuild-hosted-github-actions-runner",
    npmAccess: javascript.NpmAccess.PUBLIC,
    releaseToNpm: true,
    repositoryUrl: "https://github.com/nikovirtala/cdk-codebuild-hosted-github-actions-runner.git",
    workflowNodeVersion: defaults.minNodeVersion,
});

/* Keep files the library generates for development out of the published package. */
project.npmignore?.addPatterns("Brewfile", "pnpm-workspace.yaml");

project.synth();
