# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { addSeriesReview, listSeries, updateEpisodeProgress, getFavoriteSeriesForUser } from '@dataconnect/generated';


// Operation AddSeriesReview:  For variables, look at type AddSeriesReviewVars in ../index.d.ts
const { data } = await AddSeriesReview(dataConnect, addSeriesReviewVars);

// Operation ListSeries: 
const { data } = await ListSeries(dataConnect);

// Operation UpdateEpisodeProgress:  For variables, look at type UpdateEpisodeProgressVars in ../index.d.ts
const { data } = await UpdateEpisodeProgress(dataConnect, updateEpisodeProgressVars);

// Operation GetFavoriteSeriesForUser:  For variables, look at type GetFavoriteSeriesForUserVars in ../index.d.ts
const { data } = await GetFavoriteSeriesForUser(dataConnect, getFavoriteSeriesForUserVars);


```