import { AwsCdkConstructLibraryProject, defaults } from "@nikovirtala/projen-constructs";
import { javascript } from "projen";

const project = new AwsCdkConstructLibraryProject({
    author: defaults.author,
    authorAddress: defaults.authorAddress,
    catalog: {
        announce: true,
        twitter: "nikovirtala",
    },
    /*
     * The lowest aws-cdk-lib the package accepts (becomes the `aws-cdk-lib` peer dependency range).
     * AWS publishes no end-of-life dates for aws-cdk-lib minor versions, so the floor is the lowest
     * version without a known advisory of moderate or higher severity, in aws-cdk-lib itself or in a
     * dependency it bundles. To find it, install each candidate version in an empty directory, run
     * `npm audit --omit=dev`, and compare with the advisories of aws/aws-cdk
     * (https://github.com/aws/aws-cdk/security/advisories). Raise the floor when that version
     * changes. Checked 2026-12-26: 2.277.0 still bundles minimatch with GHSA-g3hv-75wg-m249
     * (moderate), and 2.278.0 has only a low advisory left, in minimatch.
     * `constructsVersion` is not set, so the library's default applies.
     */
    cdkVersion: "2.278.0",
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
