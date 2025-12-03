import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AddSeriesReviewData {
  seriesReview_insert: SeriesReview_Key;
}

export interface AddSeriesReviewVariables {
  seriesId: UUIDString;
  userId: UUIDString;
  rating: number;
  comment: string;
}

export interface EpisodeReview_Key {
  userId: UUIDString;
  episodeId: UUIDString;
  __typename?: 'EpisodeReview_Key';
}

export interface Episode_Key {
  id: UUIDString;
  __typename?: 'Episode_Key';
}

export interface FavoriteSeries_Key {
  userId: UUIDString;
  seriesId: UUIDString;
  __typename?: 'FavoriteSeries_Key';
}

export interface GetFavoriteSeriesForUserData {
  favoriteSeriess: ({
    series: {
      id: UUIDString;
      title: string;
      description: string;
      genre: string;
      rating?: number | null;
      thumbnailUrl: string;
    } & Series_Key;
  })[];
}

export interface GetFavoriteSeriesForUserVariables {
  userId: UUIDString;
}

export interface ListSeriesData {
  seriess: ({
    id: UUIDString;
    title: string;
    description: string;
    genre: string;
    rating?: number | null;
    thumbnailUrl: string;
  } & Series_Key)[];
}

export interface SeriesReview_Key {
  userId: UUIDString;
  seriesId: UUIDString;
  __typename?: 'SeriesReview_Key';
}

export interface Series_Key {
  id: UUIDString;
  __typename?: 'Series_Key';
}

export interface UpdateEpisodeProgressData {
  watchHistory_upsert: WatchHistory_Key;
}

export interface UpdateEpisodeProgressVariables {
  episodeId: UUIDString;
  userId: UUIDString;
  progressSeconds: number;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

export interface WatchHistory_Key {
  userId: UUIDString;
  episodeId: UUIDString;
  __typename?: 'WatchHistory_Key';
}

interface AddSeriesReviewRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddSeriesReviewVariables): MutationRef<AddSeriesReviewData, AddSeriesReviewVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddSeriesReviewVariables): MutationRef<AddSeriesReviewData, AddSeriesReviewVariables>;
  operationName: string;
}
export const addSeriesReviewRef: AddSeriesReviewRef;

export function addSeriesReview(vars: AddSeriesReviewVariables): MutationPromise<AddSeriesReviewData, AddSeriesReviewVariables>;
export function addSeriesReview(dc: DataConnect, vars: AddSeriesReviewVariables): MutationPromise<AddSeriesReviewData, AddSeriesReviewVariables>;

interface ListSeriesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListSeriesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListSeriesData, undefined>;
  operationName: string;
}
export const listSeriesRef: ListSeriesRef;

export function listSeries(): QueryPromise<ListSeriesData, undefined>;
export function listSeries(dc: DataConnect): QueryPromise<ListSeriesData, undefined>;

interface UpdateEpisodeProgressRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateEpisodeProgressVariables): MutationRef<UpdateEpisodeProgressData, UpdateEpisodeProgressVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateEpisodeProgressVariables): MutationRef<UpdateEpisodeProgressData, UpdateEpisodeProgressVariables>;
  operationName: string;
}
export const updateEpisodeProgressRef: UpdateEpisodeProgressRef;

export function updateEpisodeProgress(vars: UpdateEpisodeProgressVariables): MutationPromise<UpdateEpisodeProgressData, UpdateEpisodeProgressVariables>;
export function updateEpisodeProgress(dc: DataConnect, vars: UpdateEpisodeProgressVariables): MutationPromise<UpdateEpisodeProgressData, UpdateEpisodeProgressVariables>;

interface GetFavoriteSeriesForUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFavoriteSeriesForUserVariables): QueryRef<GetFavoriteSeriesForUserData, GetFavoriteSeriesForUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetFavoriteSeriesForUserVariables): QueryRef<GetFavoriteSeriesForUserData, GetFavoriteSeriesForUserVariables>;
  operationName: string;
}
export const getFavoriteSeriesForUserRef: GetFavoriteSeriesForUserRef;

export function getFavoriteSeriesForUser(vars: GetFavoriteSeriesForUserVariables): QueryPromise<GetFavoriteSeriesForUserData, GetFavoriteSeriesForUserVariables>;
export function getFavoriteSeriesForUser(dc: DataConnect, vars: GetFavoriteSeriesForUserVariables): QueryPromise<GetFavoriteSeriesForUserData, GetFavoriteSeriesForUserVariables>;

