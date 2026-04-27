import useSWR from 'swr';
import { Akbar330} from '../constants/data';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export interface GithubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  language: string;
  topics: string[];
  updated_at: string;
}

export const useGithubRepos = () => {
  const { data, error, isLoading } = useSWR<GithubRepo[]>(
    `https://api.github.com/users/${Akbar330}/repos?sort=updated&per_page=6`,
    fetcher
  );

  return {
    repos: data || [],
    isLoading,
    isError: error
  };
};
