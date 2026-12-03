import { queryOptions } from '@tanstack/react-query';
import { getProjects } from './projects.functions';
export const projectsQuery = queryOptions({queryKey:['projects'],queryFn:()=>getProjects(),staleTime:30000});
