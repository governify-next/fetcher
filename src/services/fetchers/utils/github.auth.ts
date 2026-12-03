import { getInstallationToken } from './github.installationToken.js';

export const checkExactlyOneAuth = [
    (config: { installationId?: number; testToken?: string }) =>
        (config.installationId === undefined) !== (config.testToken === undefined),
    { message: 'Provide either installationId or testToken, but not both' },
] as const;

export const resolveGithubToken = async ({
    installationId,
    testToken,
}: {
    installationId?: number;
    testToken?: string;
}) => {
    if (testToken) return testToken;
    return getInstallationToken(Number(installationId));
};
