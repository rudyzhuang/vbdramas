# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListSeries*](#listseries)
  - [*GetFavoriteSeriesForUser*](#getfavoriteseriesforuser)
- [**Mutations**](#mutations)
  - [*AddSeriesReview*](#addseriesreview)
  - [*UpdateEpisodeProgress*](#updateepisodeprogress)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListSeries
You can execute the `ListSeries` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listSeries(): QueryPromise<ListSeriesData, undefined>;

interface ListSeriesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListSeriesData, undefined>;
}
export const listSeriesRef: ListSeriesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listSeries(dc: DataConnect): QueryPromise<ListSeriesData, undefined>;

interface ListSeriesRef {
  ...
  (dc: DataConnect): QueryRef<ListSeriesData, undefined>;
}
export const listSeriesRef: ListSeriesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listSeriesRef:
```typescript
const name = listSeriesRef.operationName;
console.log(name);
```

### Variables
The `ListSeries` query has no variables.
### Return Type
Recall that executing the `ListSeries` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListSeriesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListSeries`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listSeries } from '@dataconnect/generated';


// Call the `listSeries()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listSeries();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listSeries(dataConnect);

console.log(data.seriess);

// Or, you can use the `Promise` API.
listSeries().then((response) => {
  const data = response.data;
  console.log(data.seriess);
});
```

### Using `ListSeries`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listSeriesRef } from '@dataconnect/generated';


// Call the `listSeriesRef()` function to get a reference to the query.
const ref = listSeriesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listSeriesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.seriess);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.seriess);
});
```

## GetFavoriteSeriesForUser
You can execute the `GetFavoriteSeriesForUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getFavoriteSeriesForUser(vars: GetFavoriteSeriesForUserVariables): QueryPromise<GetFavoriteSeriesForUserData, GetFavoriteSeriesForUserVariables>;

interface GetFavoriteSeriesForUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFavoriteSeriesForUserVariables): QueryRef<GetFavoriteSeriesForUserData, GetFavoriteSeriesForUserVariables>;
}
export const getFavoriteSeriesForUserRef: GetFavoriteSeriesForUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getFavoriteSeriesForUser(dc: DataConnect, vars: GetFavoriteSeriesForUserVariables): QueryPromise<GetFavoriteSeriesForUserData, GetFavoriteSeriesForUserVariables>;

interface GetFavoriteSeriesForUserRef {
  ...
  (dc: DataConnect, vars: GetFavoriteSeriesForUserVariables): QueryRef<GetFavoriteSeriesForUserData, GetFavoriteSeriesForUserVariables>;
}
export const getFavoriteSeriesForUserRef: GetFavoriteSeriesForUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getFavoriteSeriesForUserRef:
```typescript
const name = getFavoriteSeriesForUserRef.operationName;
console.log(name);
```

### Variables
The `GetFavoriteSeriesForUser` query requires an argument of type `GetFavoriteSeriesForUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetFavoriteSeriesForUserVariables {
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `GetFavoriteSeriesForUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetFavoriteSeriesForUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetFavoriteSeriesForUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getFavoriteSeriesForUser, GetFavoriteSeriesForUserVariables } from '@dataconnect/generated';

// The `GetFavoriteSeriesForUser` query requires an argument of type `GetFavoriteSeriesForUserVariables`:
const getFavoriteSeriesForUserVars: GetFavoriteSeriesForUserVariables = {
  userId: ..., 
};

// Call the `getFavoriteSeriesForUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getFavoriteSeriesForUser(getFavoriteSeriesForUserVars);
// Variables can be defined inline as well.
const { data } = await getFavoriteSeriesForUser({ userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getFavoriteSeriesForUser(dataConnect, getFavoriteSeriesForUserVars);

console.log(data.favoriteSeriess);

// Or, you can use the `Promise` API.
getFavoriteSeriesForUser(getFavoriteSeriesForUserVars).then((response) => {
  const data = response.data;
  console.log(data.favoriteSeriess);
});
```

### Using `GetFavoriteSeriesForUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getFavoriteSeriesForUserRef, GetFavoriteSeriesForUserVariables } from '@dataconnect/generated';

// The `GetFavoriteSeriesForUser` query requires an argument of type `GetFavoriteSeriesForUserVariables`:
const getFavoriteSeriesForUserVars: GetFavoriteSeriesForUserVariables = {
  userId: ..., 
};

// Call the `getFavoriteSeriesForUserRef()` function to get a reference to the query.
const ref = getFavoriteSeriesForUserRef(getFavoriteSeriesForUserVars);
// Variables can be defined inline as well.
const ref = getFavoriteSeriesForUserRef({ userId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getFavoriteSeriesForUserRef(dataConnect, getFavoriteSeriesForUserVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.favoriteSeriess);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.favoriteSeriess);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## AddSeriesReview
You can execute the `AddSeriesReview` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addSeriesReview(vars: AddSeriesReviewVariables): MutationPromise<AddSeriesReviewData, AddSeriesReviewVariables>;

interface AddSeriesReviewRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddSeriesReviewVariables): MutationRef<AddSeriesReviewData, AddSeriesReviewVariables>;
}
export const addSeriesReviewRef: AddSeriesReviewRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addSeriesReview(dc: DataConnect, vars: AddSeriesReviewVariables): MutationPromise<AddSeriesReviewData, AddSeriesReviewVariables>;

interface AddSeriesReviewRef {
  ...
  (dc: DataConnect, vars: AddSeriesReviewVariables): MutationRef<AddSeriesReviewData, AddSeriesReviewVariables>;
}
export const addSeriesReviewRef: AddSeriesReviewRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addSeriesReviewRef:
```typescript
const name = addSeriesReviewRef.operationName;
console.log(name);
```

### Variables
The `AddSeriesReview` mutation requires an argument of type `AddSeriesReviewVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddSeriesReviewVariables {
  seriesId: UUIDString;
  userId: UUIDString;
  rating: number;
  comment: string;
}
```
### Return Type
Recall that executing the `AddSeriesReview` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddSeriesReviewData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddSeriesReviewData {
  seriesReview_insert: SeriesReview_Key;
}
```
### Using `AddSeriesReview`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addSeriesReview, AddSeriesReviewVariables } from '@dataconnect/generated';

// The `AddSeriesReview` mutation requires an argument of type `AddSeriesReviewVariables`:
const addSeriesReviewVars: AddSeriesReviewVariables = {
  seriesId: ..., 
  userId: ..., 
  rating: ..., 
  comment: ..., 
};

// Call the `addSeriesReview()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addSeriesReview(addSeriesReviewVars);
// Variables can be defined inline as well.
const { data } = await addSeriesReview({ seriesId: ..., userId: ..., rating: ..., comment: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addSeriesReview(dataConnect, addSeriesReviewVars);

console.log(data.seriesReview_insert);

// Or, you can use the `Promise` API.
addSeriesReview(addSeriesReviewVars).then((response) => {
  const data = response.data;
  console.log(data.seriesReview_insert);
});
```

### Using `AddSeriesReview`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addSeriesReviewRef, AddSeriesReviewVariables } from '@dataconnect/generated';

// The `AddSeriesReview` mutation requires an argument of type `AddSeriesReviewVariables`:
const addSeriesReviewVars: AddSeriesReviewVariables = {
  seriesId: ..., 
  userId: ..., 
  rating: ..., 
  comment: ..., 
};

// Call the `addSeriesReviewRef()` function to get a reference to the mutation.
const ref = addSeriesReviewRef(addSeriesReviewVars);
// Variables can be defined inline as well.
const ref = addSeriesReviewRef({ seriesId: ..., userId: ..., rating: ..., comment: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addSeriesReviewRef(dataConnect, addSeriesReviewVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.seriesReview_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.seriesReview_insert);
});
```

## UpdateEpisodeProgress
You can execute the `UpdateEpisodeProgress` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateEpisodeProgress(vars: UpdateEpisodeProgressVariables): MutationPromise<UpdateEpisodeProgressData, UpdateEpisodeProgressVariables>;

interface UpdateEpisodeProgressRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateEpisodeProgressVariables): MutationRef<UpdateEpisodeProgressData, UpdateEpisodeProgressVariables>;
}
export const updateEpisodeProgressRef: UpdateEpisodeProgressRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateEpisodeProgress(dc: DataConnect, vars: UpdateEpisodeProgressVariables): MutationPromise<UpdateEpisodeProgressData, UpdateEpisodeProgressVariables>;

interface UpdateEpisodeProgressRef {
  ...
  (dc: DataConnect, vars: UpdateEpisodeProgressVariables): MutationRef<UpdateEpisodeProgressData, UpdateEpisodeProgressVariables>;
}
export const updateEpisodeProgressRef: UpdateEpisodeProgressRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateEpisodeProgressRef:
```typescript
const name = updateEpisodeProgressRef.operationName;
console.log(name);
```

### Variables
The `UpdateEpisodeProgress` mutation requires an argument of type `UpdateEpisodeProgressVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateEpisodeProgressVariables {
  episodeId: UUIDString;
  userId: UUIDString;
  progressSeconds: number;
}
```
### Return Type
Recall that executing the `UpdateEpisodeProgress` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateEpisodeProgressData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateEpisodeProgressData {
  watchHistory_upsert: WatchHistory_Key;
}
```
### Using `UpdateEpisodeProgress`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateEpisodeProgress, UpdateEpisodeProgressVariables } from '@dataconnect/generated';

// The `UpdateEpisodeProgress` mutation requires an argument of type `UpdateEpisodeProgressVariables`:
const updateEpisodeProgressVars: UpdateEpisodeProgressVariables = {
  episodeId: ..., 
  userId: ..., 
  progressSeconds: ..., 
};

// Call the `updateEpisodeProgress()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateEpisodeProgress(updateEpisodeProgressVars);
// Variables can be defined inline as well.
const { data } = await updateEpisodeProgress({ episodeId: ..., userId: ..., progressSeconds: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateEpisodeProgress(dataConnect, updateEpisodeProgressVars);

console.log(data.watchHistory_upsert);

// Or, you can use the `Promise` API.
updateEpisodeProgress(updateEpisodeProgressVars).then((response) => {
  const data = response.data;
  console.log(data.watchHistory_upsert);
});
```

### Using `UpdateEpisodeProgress`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateEpisodeProgressRef, UpdateEpisodeProgressVariables } from '@dataconnect/generated';

// The `UpdateEpisodeProgress` mutation requires an argument of type `UpdateEpisodeProgressVariables`:
const updateEpisodeProgressVars: UpdateEpisodeProgressVariables = {
  episodeId: ..., 
  userId: ..., 
  progressSeconds: ..., 
};

// Call the `updateEpisodeProgressRef()` function to get a reference to the mutation.
const ref = updateEpisodeProgressRef(updateEpisodeProgressVars);
// Variables can be defined inline as well.
const ref = updateEpisodeProgressRef({ episodeId: ..., userId: ..., progressSeconds: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateEpisodeProgressRef(dataConnect, updateEpisodeProgressVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.watchHistory_upsert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.watchHistory_upsert);
});
```

