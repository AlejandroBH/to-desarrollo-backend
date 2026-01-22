import { AppDataSource } from './data-source';

export { AppDataSource };
export const getRepository = AppDataSource.getRepository.bind(AppDataSource);
