import { z } from 'zod';
import { IFetcher } from '../../../../../types/fetcher.js';
import { TemporalCapability } from '../../../../../types/temporal.js';
import { githubGraphQL } from '../../../utils/github.api.util.js';
import { checkExactlyOneAuth, resolveGithubToken } from '../../../utils/github.auth.js';

interface PullRequestsPage {
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
    nodes: unknown[];
}

const getPullRequests = async (
    owner: string,
    repository: string,
    token: string,
): Promise<unknown[]> => {
    const pullRequests: unknown[] = [];
    let hasNextPage = true;
    let endCursor: string | null = null;

    while (hasNextPage) {
        const query = `
        query {
          repository(owner: "${owner}", name: "${repository}") {
            pullRequests(first: 100, after: ${endCursor ? `"${endCursor}"` : null}) {
              pageInfo {
                hasNextPage
                endCursor
              }
              nodes {
                id
                number
                title
                url
                body
                bodyText
                baseRefName
                headRefName
                createdAt
                mergedAt
                closedAt
                author {
                  login
                }
                mergedBy {
                  login
                }
                comments(first: 50) {
                  nodes {
                    author {
                      login
                    }
                    bodyText
                    createdAt
                  }
                }
                reviews(first: 30) {
                  nodes {
                    state
                    createdAt
                    bodyText
                    author {
                      login
                    }
                  }
                }
              }
            }
          }
        }`;
        const data = (await githubGraphQL(query, token)) as {
            repository: { pullRequests: PullRequestsPage };
        };
        const page = data.repository.pullRequests;
        pullRequests.push(...page.nodes);
        hasNextPage = page.pageInfo.hasNextPage;
        endCursor = page.pageInfo.endCursor;
    }
    return pullRequests;
};

export const FT_HIST_GQL_GITHUB_PULL_REQUESTS: IFetcher = {
    id: 'FT_HIST_GQL_GITHUB_PULL_REQUESTS',
    temporalCapability: TemporalCapability.HISTORICAL,
    info: {
        title: 'GitHub Pull Requests Fetcher',
        description:
            'Fetches every raw pull request of a GitHub repository, including its comments and reviews.',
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
        return { data: await getPullRequests(owner, repository, token) };
    },
};
