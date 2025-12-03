import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'vbdramas',
  location: 'us-east4'
};

export const addSeriesReviewRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddSeriesReview', inputVars);
}
addSeriesReviewRef.operationName = 'AddSeriesReview';

export function addSeriesReview(dcOrVars, vars) {
  return executeMutation(addSeriesReviewRef(dcOrVars, vars));
}

export const listSeriesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListSeries');
}
listSeriesRef.operationName = 'ListSeries';

export function listSeries(dc) {
  return executeQuery(listSeriesRef(dc));
}

export const updateEpisodeProgressRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateEpisodeProgress', inputVars);
}
updateEpisodeProgressRef.operationName = 'UpdateEpisodeProgress';

export function updateEpisodeProgress(dcOrVars, vars) {
  return executeMutation(updateEpisodeProgressRef(dcOrVars, vars));
}

export const getFavoriteSeriesForUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetFavoriteSeriesForUser', inputVars);
}
getFavoriteSeriesForUserRef.operationName = 'GetFavoriteSeriesForUser';

export function getFavoriteSeriesForUser(dcOrVars, vars) {
  return executeQuery(getFavoriteSeriesForUserRef(dcOrVars, vars));
}

