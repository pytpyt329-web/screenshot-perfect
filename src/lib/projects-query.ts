import { queryOptions } from '@tanstack/react-query';
import { getProjects } from './projects.functions';
export const projectsQuery = queryOptions({queryKey:['projects'],queryFn:()=>getProjects(),staleTime:30000});
import { getStudioContent } from './projects.functions';
export const studioContentQuery = queryOptions({queryKey:['studio-content'],queryFn:()=>getStudioContent(),staleTime:30000});
