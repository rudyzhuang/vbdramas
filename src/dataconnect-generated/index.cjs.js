const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'vbdramas',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const addSeriesReviewRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddSeriesReview', inputVars);
}
addSeriesReviewRef.operationName = 'AddSeriesReview';
exports.addSeriesReviewRef = addSeriesReviewRef;

exports.addSeriesReview = function addSeriesReview(dcOrVars, vars) {
  return executeMutation(addSeriesReviewRef(dcOrVars, vars));
};

const listSeriesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListSeries');
}
listSeriesRef.operationName = 'ListSeries';
exports.listSeriesRef = listSeriesRef;

exports.listSeries = function listSeries(dc) {
  return executeQuery(listSeriesRef(dc));
};

const updateEpisodeProgressRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateEpisodeProgress', inputVars);
}
updateEpisodeProgressRef.operationName = 'UpdateEpisodeProgress';
exports.updateEpisodeProgressRef = updateEpisodeProgressRef;

exports.updateEpisodeProgress = function updateEpisodeProgress(dcOrVars, vars) {
  return executeMutation(updateEpisodeProgressRef(dcOrVars, vars));
};

const getFavoriteSeriesForUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetFavoriteSeriesForUser', inputVars);
}
getFavoriteSeriesForUserRef.operationName = 'GetFavoriteSeriesForUser';
exports.getFavoriteSeriesForUserRef = getFavoriteSeriesForUserRef;

exports.getFavoriteSeriesForUser = function getFavoriteSeriesForUser(dcOrVars, vars) {
  return executeQuery(getFavoriteSeriesForUserRef(dcOrVars, vars));
};
