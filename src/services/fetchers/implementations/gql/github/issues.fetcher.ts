import { z } from 'zod';
import { IFetcher } from '../../../../../types/fetcher.js';
import { TemporalCapability } from '../../../../../types/temporal.js';
import { githubGraphQL } from '../../../utils/github.api.util.js';
import { checkExactlyOneAuth, resolveGithubToken } from '../../../utils/github.auth.js';

export const getGithubIssues = async (
    owner: string,
    repository: string,
    token: string,
): Promise<unknown[]> => {
    const githubIssues: unknown[] = [];
    let hasNextPage = true;
    let endCursor: string | null = null;

    while (hasNextPage) {
        const issuesQuery = `{
            repository(owner: "${owner}", name: "${repository}") {
                issues(first: 100, after: ${endCursor ? `"${endCursor}"` : null}) {
                    pageInfo {
                        hasNextPage
                        endCursor
                    }
                    nodes {
                        number
                        title
                        url
                        updatedAt
                        createdAt
                        assignees(first: 10) {
                            nodes {
                                name
                                login
                            }
                        }
                        linkedBranches(first: 10) {
                            nodes {
                                ref {
                                    name
                                }
                            }
                        }
                        closedByPullRequestsReferences(first: 10) {
                            nodes {
                                number
                                title
                                state
                            }
                        }
                    }
                }
            }
        }`;

        const data = (await githubGraphQL(issuesQuery, token)) as {
            repository: {
                issues: {
                    pageInfo: { hasNextPage: boolean; endCursor: string | null };
                    nodes: unknown[];
                };
            };
        };
        const page = data.repository.issues;

        githubIssues.push(...page.nodes);
        hasNextPage = page.pageInfo.hasNextPage;
        endCursor = page.pageInfo.endCursor;
    }

    return githubIssues;
};

export const FT_SNAP_GQL_GITHUB_ISSUES: IFetcher = {
    id: 'FT_SNAP_GQL_GITHUB_ISSUES',
    temporalCapability: TemporalCapability.SNAPSHOT,
    info: {
        title: 'GitHub Issues Fetcher',
        description:
            'Fetches every raw issue of a GitHub repository, including its linked branches and closing pull requests.',
        example: '',
    },
    fetcherConfigSchema: z
        .object({
            owner: z.string(),
            repository: z.string(),
            installationId: z.coerce.number().int().positive().optional(),
            testToken: z.string().min(1).optional(),
        })
        .refine(...checkExactlyOneAuth),
    fetch: async (fetcherConfig) => {
        const { owner, repository, ...auth } = fetcherConfig as {
            owner: string;
            repository: string;
            installationId?: number;
            testToken?: string;
        };

        const token = await resolveGithubToken(auth);
        return { data: await getGithubIssues(owner, repository, token) };
    },
};
