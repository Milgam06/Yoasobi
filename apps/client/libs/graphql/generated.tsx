import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
const defaultOptions = {} as const;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** A date-time string at UTC, such as 2019-12-03T09:54:33Z, compliant with the date-time format. */
  DateTime: { input: string; output: string; }
};

export type CreateHistoryInputDto = {
  image: Array<Scalars['String']['input']>;
  note: Scalars['String']['input'];
  title: Scalars['String']['input'];
  yoasobiId: Scalars['String']['input'];
};

export type CreateHistoryOutputDto = {
  __typename?: 'CreateHistoryOutputDto';
  historyId: Scalars['String']['output'];
};

export type CreateUserInputDto = {
  name: Scalars['String']['input'];
  timezone: Scalars['String']['input'];
};

export type CreateUserOutputDto = {
  __typename?: 'CreateUserOutputDto';
  user: UserEntity;
};

export type CreateYoasobiInputDto = {
  alarmTime: Scalars['DateTime']['input'];
  dayOfWeek: DayOfWeek;
  duration: Scalars['Int']['input'];
  yoasobiDate: Scalars['DateTime']['input'];
};

export type CreateYoasobiOutputDto = {
  __typename?: 'CreateYoasobiOutputDto';
  yoasobi: YoasobiEntity;
};

export enum DayOfWeek {
  Friday = 'FRIDAY',
  Monday = 'MONDAY',
  Saturday = 'SATURDAY',
  Sunday = 'SUNDAY',
  Thursday = 'THURSDAY',
  Tuesday = 'TUESDAY',
  Wednesday = 'WEDNESDAY'
}

export type DeleteHistoryInputDto = {
  historyId: Scalars['String']['input'];
};

export type DeleteHistoryOutputDto = {
  __typename?: 'DeleteHistoryOutputDto';
  success: Scalars['Boolean']['output'];
};

export type DeleteUserOutputDto = {
  __typename?: 'DeleteUserOutputDto';
  success: Scalars['Boolean']['output'];
};

export type DeleteYoasobiInputDto = {
  yoasobiId: Scalars['String']['input'];
};

export type DeleteYoasobiOutputDto = {
  __typename?: 'DeleteYoasobiOutputDto';
  success: Scalars['Boolean']['output'];
};

export type GetHistoriesOutputDto = {
  __typename?: 'GetHistoriesOutputDto';
  histories: Array<HistoryEntity>;
};

export type GetHistoryWithYoasobiInputDto = {
  historyId: Scalars['String']['input'];
};

export type GetHistoryWithYoasobiOutputDto = {
  __typename?: 'GetHistoryWithYoasobiOutputDto';
  history: HistoryEntity;
  yoasobi: YoasobiEntity;
};

export type GetUserOutputDto = {
  __typename?: 'GetUserOutputDto';
  user?: Maybe<UserEntity>;
};

export type GetUsersOutputDto = {
  __typename?: 'GetUsersOutputDto';
  users: Array<UserEntity>;
};

export type GetYoasobiInputDto = {
  weekStartDate: Scalars['DateTime']['input'];
};

export type GetYoasobiOutputDto = {
  __typename?: 'GetYoasobiOutputDto';
  yoasobi?: Maybe<YoasobiEntity>;
};

export type GetYoasobisWithHistoryOutputDto = {
  __typename?: 'GetYoasobisWithHistoryOutputDto';
  yoasobis: Array<YoasobiWithHistory>;
};

export type HistoryEntity = {
  __typename?: 'HistoryEntity';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  image: Array<Scalars['String']['output']>;
  note: Scalars['String']['output'];
  title: Scalars['String']['output'];
  userId: Scalars['String']['output'];
  yoasobiId: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  createHistory: CreateHistoryOutputDto;
  createUser: CreateUserOutputDto;
  createYoasobi: CreateYoasobiOutputDto;
  deleteHistory: DeleteHistoryOutputDto;
  deleteUser: DeleteUserOutputDto;
  deleteYoasobi: DeleteYoasobiOutputDto;
  updateHistory: UpdateHistoryOutputDto;
};


export type MutationCreateHistoryArgs = {
  input: CreateHistoryInputDto;
};


export type MutationCreateUserArgs = {
  input: CreateUserInputDto;
};


export type MutationCreateYoasobiArgs = {
  input: CreateYoasobiInputDto;
};


export type MutationDeleteHistoryArgs = {
  input: DeleteHistoryInputDto;
};


export type MutationDeleteYoasobiArgs = {
  input: DeleteYoasobiInputDto;
};


export type MutationUpdateHistoryArgs = {
  input: UpdateHistoryInputDto;
};

export type Query = {
  __typename?: 'Query';
  getHistories: GetHistoriesOutputDto;
  getHistoryWithYoasobi: GetHistoryWithYoasobiOutputDto;
  getUser: GetUserOutputDto;
  getUsers: GetUsersOutputDto;
  getYoasobi: GetYoasobiOutputDto;
  getYoasobisWithHistory: GetYoasobisWithHistoryOutputDto;
};


export type QueryGetHistoryWithYoasobiArgs = {
  input: GetHistoryWithYoasobiInputDto;
};


export type QueryGetYoasobiArgs = {
  input: GetYoasobiInputDto;
};

export type UpdateHistoryInputDto = {
  historyId: Scalars['String']['input'];
  image: Array<Scalars['String']['input']>;
  note: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type UpdateHistoryOutputDto = {
  __typename?: 'UpdateHistoryOutputDto';
  success: Scalars['Boolean']['output'];
};

export type UserEntity = {
  __typename?: 'UserEntity';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  timezone: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type YoasobiEntity = {
  __typename?: 'YoasobiEntity';
  alarmTime: Scalars['DateTime']['output'];
  createdAt: Scalars['DateTime']['output'];
  dayOfWeek: DayOfWeek;
  duration: Scalars['Int']['output'];
  id: Scalars['String']['output'];
  userId: Scalars['String']['output'];
  weekStartDate: Scalars['DateTime']['output'];
  yoasobiDate: Scalars['DateTime']['output'];
};

export type YoasobiHistory = {
  __typename?: 'YoasobiHistory';
  id: Scalars['String']['output'];
  image: Array<Scalars['String']['output']>;
  note: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type YoasobiWithHistory = {
  __typename?: 'YoasobiWithHistory';
  alarmTime: Scalars['DateTime']['output'];
  createdAt: Scalars['DateTime']['output'];
  dayOfWeek: DayOfWeek;
  duration: Scalars['Int']['output'];
  history?: Maybe<YoasobiHistory>;
  id: Scalars['String']['output'];
  userId: Scalars['String']['output'];
  weekStartDate: Scalars['DateTime']['output'];
  yoasobiDate: Scalars['DateTime']['output'];
};

export type CreateUserMutationVariables = Exact<{
  input: CreateUserInputDto;
}>;


export type CreateUserMutation = { __typename?: 'Mutation', createUser: { __typename?: 'CreateUserOutputDto', user: { __typename?: 'UserEntity', id: string, name: string, timezone: string, createdAt: string, updatedAt: string } } };

export type GetExistingUserQueryVariables = Exact<{ [key: string]: never; }>;


export type GetExistingUserQuery = { __typename?: 'Query', getUser: { __typename?: 'GetUserOutputDto', user?: { __typename?: 'UserEntity', id: string, name: string, timezone: string, createdAt: string, updatedAt: string } | null } };

export type CreateHistoryMutationVariables = Exact<{
  input: CreateHistoryInputDto;
}>;


export type CreateHistoryMutation = { __typename?: 'Mutation', createHistory: { __typename?: 'CreateHistoryOutputDto', historyId: string } };

export type GetHistoriesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetHistoriesQuery = { __typename?: 'Query', getYoasobisWithHistory: { __typename?: 'GetYoasobisWithHistoryOutputDto', yoasobis: Array<{ __typename?: 'YoasobiWithHistory', id: string, yoasobiDate: string, duration: number, history?: { __typename?: 'YoasobiHistory', id: string, title: string, note: string, image: Array<string> } | null }> } };

export type GetHistoryWithYoasobiQueryVariables = Exact<{
  input: GetHistoryWithYoasobiInputDto;
}>;


export type GetHistoryWithYoasobiQuery = { __typename?: 'Query', getHistoryWithYoasobi: { __typename?: 'GetHistoryWithYoasobiOutputDto', history: { __typename?: 'HistoryEntity', id: string, title: string, note: string, image: Array<string> }, yoasobi: { __typename?: 'YoasobiEntity', yoasobiDate: string, duration: number } } };

export type YoasobiFieldsFragment = { __typename?: 'YoasobiEntity', id: string, yoasobiDate: string, dayOfWeek: DayOfWeek, alarmTime: string, duration: number, createdAt: string };

export type GetWeeklyYoasobiQueryVariables = Exact<{
  input: GetYoasobiInputDto;
}>;


export type GetWeeklyYoasobiQuery = { __typename?: 'Query', getYoasobi: { __typename?: 'GetYoasobiOutputDto', yoasobi?: { __typename?: 'YoasobiEntity', id: string, yoasobiDate: string, dayOfWeek: DayOfWeek, alarmTime: string, duration: number, createdAt: string } | null } };

export type CreateYoasobiMutationVariables = Exact<{
  input: CreateYoasobiInputDto;
}>;


export type CreateYoasobiMutation = { __typename?: 'Mutation', createYoasobi: { __typename?: 'CreateYoasobiOutputDto', yoasobi: { __typename?: 'YoasobiEntity', id: string, yoasobiDate: string, dayOfWeek: DayOfWeek, alarmTime: string, duration: number, createdAt: string } } };

export type GetProfileRecordsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetProfileRecordsQuery = { __typename?: 'Query', getYoasobisWithHistory: { __typename?: 'GetYoasobisWithHistoryOutputDto', yoasobis: Array<{ __typename?: 'YoasobiWithHistory', id: string, history?: { __typename?: 'YoasobiHistory', id: string } | null }> } };

export type DeleteAccountMutationVariables = Exact<{ [key: string]: never; }>;


export type DeleteAccountMutation = { __typename?: 'Mutation', deleteUser: { __typename?: 'DeleteUserOutputDto', success: boolean } };

export const YoasobiFieldsFragmentDoc = gql`
    fragment YoasobiFields on YoasobiEntity {
  id
  yoasobiDate
  dayOfWeek
  alarmTime
  duration
  createdAt
}
    `;
export const CreateUserDocument = gql`
    mutation CreateUser($input: CreateUserInputDto!) {
  createUser(input: $input) {
    user {
      id
      name
      timezone
      createdAt
      updatedAt
    }
  }
}
    `;
export type CreateUserMutationFn = Apollo.MutationFunction<CreateUserMutation, CreateUserMutationVariables>;

/**
 * __useCreateUserMutation__
 *
 * To run a mutation, you first call `useCreateUserMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateUserMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createUserMutation, { data, loading, error }] = useCreateUserMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateUserMutation(baseOptions?: Apollo.MutationHookOptions<CreateUserMutation, CreateUserMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateUserMutation, CreateUserMutationVariables>(CreateUserDocument, options);
      }
export type CreateUserMutationHookResult = ReturnType<typeof useCreateUserMutation>;
export type CreateUserMutationResult = Apollo.MutationResult<CreateUserMutation>;
export type CreateUserMutationOptions = Apollo.BaseMutationOptions<CreateUserMutation, CreateUserMutationVariables>;
export const GetExistingUserDocument = gql`
    query getExistingUser {
  getUser {
    user {
      id
      name
      timezone
      createdAt
      updatedAt
    }
  }
}
    `;

/**
 * __useGetExistingUserQuery__
 *
 * To run a query within a React component, call `useGetExistingUserQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetExistingUserQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetExistingUserQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetExistingUserQuery(baseOptions?: Apollo.QueryHookOptions<GetExistingUserQuery, GetExistingUserQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetExistingUserQuery, GetExistingUserQueryVariables>(GetExistingUserDocument, options);
      }
export function useGetExistingUserLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetExistingUserQuery, GetExistingUserQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetExistingUserQuery, GetExistingUserQueryVariables>(GetExistingUserDocument, options);
        }
// @ts-ignore
export function useGetExistingUserSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetExistingUserQuery, GetExistingUserQueryVariables>): Apollo.UseSuspenseQueryResult<GetExistingUserQuery, GetExistingUserQueryVariables>;
export function useGetExistingUserSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetExistingUserQuery, GetExistingUserQueryVariables>): Apollo.UseSuspenseQueryResult<GetExistingUserQuery | undefined, GetExistingUserQueryVariables>;
export function useGetExistingUserSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetExistingUserQuery, GetExistingUserQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetExistingUserQuery, GetExistingUserQueryVariables>(GetExistingUserDocument, options);
        }
export type GetExistingUserQueryHookResult = ReturnType<typeof useGetExistingUserQuery>;
export type GetExistingUserLazyQueryHookResult = ReturnType<typeof useGetExistingUserLazyQuery>;
export type GetExistingUserSuspenseQueryHookResult = ReturnType<typeof useGetExistingUserSuspenseQuery>;
export type GetExistingUserQueryResult = Apollo.QueryResult<GetExistingUserQuery, GetExistingUserQueryVariables>;
export const CreateHistoryDocument = gql`
    mutation CreateHistory($input: CreateHistoryInputDto!) {
  createHistory(input: $input) {
    historyId
  }
}
    `;
export type CreateHistoryMutationFn = Apollo.MutationFunction<CreateHistoryMutation, CreateHistoryMutationVariables>;

/**
 * __useCreateHistoryMutation__
 *
 * To run a mutation, you first call `useCreateHistoryMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateHistoryMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createHistoryMutation, { data, loading, error }] = useCreateHistoryMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateHistoryMutation(baseOptions?: Apollo.MutationHookOptions<CreateHistoryMutation, CreateHistoryMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateHistoryMutation, CreateHistoryMutationVariables>(CreateHistoryDocument, options);
      }
export type CreateHistoryMutationHookResult = ReturnType<typeof useCreateHistoryMutation>;
export type CreateHistoryMutationResult = Apollo.MutationResult<CreateHistoryMutation>;
export type CreateHistoryMutationOptions = Apollo.BaseMutationOptions<CreateHistoryMutation, CreateHistoryMutationVariables>;
export const GetHistoriesDocument = gql`
    query GetHistories {
  getYoasobisWithHistory {
    yoasobis {
      id
      yoasobiDate
      duration
      history {
        id
        title
        note
        image
      }
    }
  }
}
    `;

/**
 * __useGetHistoriesQuery__
 *
 * To run a query within a React component, call `useGetHistoriesQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetHistoriesQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetHistoriesQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetHistoriesQuery(baseOptions?: Apollo.QueryHookOptions<GetHistoriesQuery, GetHistoriesQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetHistoriesQuery, GetHistoriesQueryVariables>(GetHistoriesDocument, options);
      }
export function useGetHistoriesLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetHistoriesQuery, GetHistoriesQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetHistoriesQuery, GetHistoriesQueryVariables>(GetHistoriesDocument, options);
        }
// @ts-ignore
export function useGetHistoriesSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetHistoriesQuery, GetHistoriesQueryVariables>): Apollo.UseSuspenseQueryResult<GetHistoriesQuery, GetHistoriesQueryVariables>;
export function useGetHistoriesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetHistoriesQuery, GetHistoriesQueryVariables>): Apollo.UseSuspenseQueryResult<GetHistoriesQuery | undefined, GetHistoriesQueryVariables>;
export function useGetHistoriesSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetHistoriesQuery, GetHistoriesQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetHistoriesQuery, GetHistoriesQueryVariables>(GetHistoriesDocument, options);
        }
export type GetHistoriesQueryHookResult = ReturnType<typeof useGetHistoriesQuery>;
export type GetHistoriesLazyQueryHookResult = ReturnType<typeof useGetHistoriesLazyQuery>;
export type GetHistoriesSuspenseQueryHookResult = ReturnType<typeof useGetHistoriesSuspenseQuery>;
export type GetHistoriesQueryResult = Apollo.QueryResult<GetHistoriesQuery, GetHistoriesQueryVariables>;
export const GetHistoryWithYoasobiDocument = gql`
    query GetHistoryWithYoasobi($input: GetHistoryWithYoasobiInputDto!) {
  getHistoryWithYoasobi(input: $input) {
    history {
      id
      title
      note
      image
    }
    yoasobi {
      yoasobiDate
      duration
    }
  }
}
    `;

/**
 * __useGetHistoryWithYoasobiQuery__
 *
 * To run a query within a React component, call `useGetHistoryWithYoasobiQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetHistoryWithYoasobiQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetHistoryWithYoasobiQuery({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useGetHistoryWithYoasobiQuery(baseOptions: Apollo.QueryHookOptions<GetHistoryWithYoasobiQuery, GetHistoryWithYoasobiQueryVariables> & ({ variables: GetHistoryWithYoasobiQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetHistoryWithYoasobiQuery, GetHistoryWithYoasobiQueryVariables>(GetHistoryWithYoasobiDocument, options);
      }
export function useGetHistoryWithYoasobiLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetHistoryWithYoasobiQuery, GetHistoryWithYoasobiQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetHistoryWithYoasobiQuery, GetHistoryWithYoasobiQueryVariables>(GetHistoryWithYoasobiDocument, options);
        }
// @ts-ignore
export function useGetHistoryWithYoasobiSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetHistoryWithYoasobiQuery, GetHistoryWithYoasobiQueryVariables>): Apollo.UseSuspenseQueryResult<GetHistoryWithYoasobiQuery, GetHistoryWithYoasobiQueryVariables>;
export function useGetHistoryWithYoasobiSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetHistoryWithYoasobiQuery, GetHistoryWithYoasobiQueryVariables>): Apollo.UseSuspenseQueryResult<GetHistoryWithYoasobiQuery | undefined, GetHistoryWithYoasobiQueryVariables>;
export function useGetHistoryWithYoasobiSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetHistoryWithYoasobiQuery, GetHistoryWithYoasobiQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetHistoryWithYoasobiQuery, GetHistoryWithYoasobiQueryVariables>(GetHistoryWithYoasobiDocument, options);
        }
export type GetHistoryWithYoasobiQueryHookResult = ReturnType<typeof useGetHistoryWithYoasobiQuery>;
export type GetHistoryWithYoasobiLazyQueryHookResult = ReturnType<typeof useGetHistoryWithYoasobiLazyQuery>;
export type GetHistoryWithYoasobiSuspenseQueryHookResult = ReturnType<typeof useGetHistoryWithYoasobiSuspenseQuery>;
export type GetHistoryWithYoasobiQueryResult = Apollo.QueryResult<GetHistoryWithYoasobiQuery, GetHistoryWithYoasobiQueryVariables>;
export const GetWeeklyYoasobiDocument = gql`
    query getWeeklyYoasobi($input: GetYoasobiInputDto!) {
  getYoasobi(input: $input) {
    yoasobi {
      ...YoasobiFields
    }
  }
}
    ${YoasobiFieldsFragmentDoc}`;

/**
 * __useGetWeeklyYoasobiQuery__
 *
 * To run a query within a React component, call `useGetWeeklyYoasobiQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetWeeklyYoasobiQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetWeeklyYoasobiQuery({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useGetWeeklyYoasobiQuery(baseOptions: Apollo.QueryHookOptions<GetWeeklyYoasobiQuery, GetWeeklyYoasobiQueryVariables> & ({ variables: GetWeeklyYoasobiQueryVariables; skip?: boolean; } | { skip: boolean; }) ) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetWeeklyYoasobiQuery, GetWeeklyYoasobiQueryVariables>(GetWeeklyYoasobiDocument, options);
      }
export function useGetWeeklyYoasobiLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetWeeklyYoasobiQuery, GetWeeklyYoasobiQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetWeeklyYoasobiQuery, GetWeeklyYoasobiQueryVariables>(GetWeeklyYoasobiDocument, options);
        }
// @ts-ignore
export function useGetWeeklyYoasobiSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetWeeklyYoasobiQuery, GetWeeklyYoasobiQueryVariables>): Apollo.UseSuspenseQueryResult<GetWeeklyYoasobiQuery, GetWeeklyYoasobiQueryVariables>;
export function useGetWeeklyYoasobiSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetWeeklyYoasobiQuery, GetWeeklyYoasobiQueryVariables>): Apollo.UseSuspenseQueryResult<GetWeeklyYoasobiQuery | undefined, GetWeeklyYoasobiQueryVariables>;
export function useGetWeeklyYoasobiSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetWeeklyYoasobiQuery, GetWeeklyYoasobiQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetWeeklyYoasobiQuery, GetWeeklyYoasobiQueryVariables>(GetWeeklyYoasobiDocument, options);
        }
export type GetWeeklyYoasobiQueryHookResult = ReturnType<typeof useGetWeeklyYoasobiQuery>;
export type GetWeeklyYoasobiLazyQueryHookResult = ReturnType<typeof useGetWeeklyYoasobiLazyQuery>;
export type GetWeeklyYoasobiSuspenseQueryHookResult = ReturnType<typeof useGetWeeklyYoasobiSuspenseQuery>;
export type GetWeeklyYoasobiQueryResult = Apollo.QueryResult<GetWeeklyYoasobiQuery, GetWeeklyYoasobiQueryVariables>;
export const CreateYoasobiDocument = gql`
    mutation createYoasobi($input: CreateYoasobiInputDto!) {
  createYoasobi(input: $input) {
    yoasobi {
      ...YoasobiFields
    }
  }
}
    ${YoasobiFieldsFragmentDoc}`;
export type CreateYoasobiMutationFn = Apollo.MutationFunction<CreateYoasobiMutation, CreateYoasobiMutationVariables>;

/**
 * __useCreateYoasobiMutation__
 *
 * To run a mutation, you first call `useCreateYoasobiMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useCreateYoasobiMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [createYoasobiMutation, { data, loading, error }] = useCreateYoasobiMutation({
 *   variables: {
 *      input: // value for 'input'
 *   },
 * });
 */
export function useCreateYoasobiMutation(baseOptions?: Apollo.MutationHookOptions<CreateYoasobiMutation, CreateYoasobiMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<CreateYoasobiMutation, CreateYoasobiMutationVariables>(CreateYoasobiDocument, options);
      }
export type CreateYoasobiMutationHookResult = ReturnType<typeof useCreateYoasobiMutation>;
export type CreateYoasobiMutationResult = Apollo.MutationResult<CreateYoasobiMutation>;
export type CreateYoasobiMutationOptions = Apollo.BaseMutationOptions<CreateYoasobiMutation, CreateYoasobiMutationVariables>;
export const GetProfileRecordsDocument = gql`
    query GetProfileRecords {
  getYoasobisWithHistory {
    yoasobis {
      id
      history {
        id
      }
    }
  }
}
    `;

/**
 * __useGetProfileRecordsQuery__
 *
 * To run a query within a React component, call `useGetProfileRecordsQuery` and pass it any options that fit your needs.
 * When your component renders, `useGetProfileRecordsQuery` returns an object from Apollo Client that contains loading, error, and data properties
 * you can use to render your UI.
 *
 * @param baseOptions options that will be passed into the query, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options;
 *
 * @example
 * const { data, loading, error } = useGetProfileRecordsQuery({
 *   variables: {
 *   },
 * });
 */
export function useGetProfileRecordsQuery(baseOptions?: Apollo.QueryHookOptions<GetProfileRecordsQuery, GetProfileRecordsQueryVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useQuery<GetProfileRecordsQuery, GetProfileRecordsQueryVariables>(GetProfileRecordsDocument, options);
      }
export function useGetProfileRecordsLazyQuery(baseOptions?: Apollo.LazyQueryHookOptions<GetProfileRecordsQuery, GetProfileRecordsQueryVariables>) {
          const options = {...defaultOptions, ...baseOptions}
          return Apollo.useLazyQuery<GetProfileRecordsQuery, GetProfileRecordsQueryVariables>(GetProfileRecordsDocument, options);
        }
// @ts-ignore
export function useGetProfileRecordsSuspenseQuery(baseOptions?: Apollo.SuspenseQueryHookOptions<GetProfileRecordsQuery, GetProfileRecordsQueryVariables>): Apollo.UseSuspenseQueryResult<GetProfileRecordsQuery, GetProfileRecordsQueryVariables>;
export function useGetProfileRecordsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetProfileRecordsQuery, GetProfileRecordsQueryVariables>): Apollo.UseSuspenseQueryResult<GetProfileRecordsQuery | undefined, GetProfileRecordsQueryVariables>;
export function useGetProfileRecordsSuspenseQuery(baseOptions?: Apollo.SkipToken | Apollo.SuspenseQueryHookOptions<GetProfileRecordsQuery, GetProfileRecordsQueryVariables>) {
          const options = baseOptions === Apollo.skipToken ? baseOptions : {...defaultOptions, ...baseOptions}
          return Apollo.useSuspenseQuery<GetProfileRecordsQuery, GetProfileRecordsQueryVariables>(GetProfileRecordsDocument, options);
        }
export type GetProfileRecordsQueryHookResult = ReturnType<typeof useGetProfileRecordsQuery>;
export type GetProfileRecordsLazyQueryHookResult = ReturnType<typeof useGetProfileRecordsLazyQuery>;
export type GetProfileRecordsSuspenseQueryHookResult = ReturnType<typeof useGetProfileRecordsSuspenseQuery>;
export type GetProfileRecordsQueryResult = Apollo.QueryResult<GetProfileRecordsQuery, GetProfileRecordsQueryVariables>;
export const DeleteAccountDocument = gql`
    mutation DeleteAccount {
  deleteUser {
    success
  }
}
    `;
export type DeleteAccountMutationFn = Apollo.MutationFunction<DeleteAccountMutation, DeleteAccountMutationVariables>;

/**
 * __useDeleteAccountMutation__
 *
 * To run a mutation, you first call `useDeleteAccountMutation` within a React component and pass it any options that fit your needs.
 * When your component renders, `useDeleteAccountMutation` returns a tuple that includes:
 * - A mutate function that you can call at any time to execute the mutation
 * - An object with fields that represent the current status of the mutation's execution
 *
 * @param baseOptions options that will be passed into the mutation, supported options are listed on: https://www.apollographql.com/docs/react/api/react-hooks/#options-2;
 *
 * @example
 * const [deleteAccountMutation, { data, loading, error }] = useDeleteAccountMutation({
 *   variables: {
 *   },
 * });
 */
export function useDeleteAccountMutation(baseOptions?: Apollo.MutationHookOptions<DeleteAccountMutation, DeleteAccountMutationVariables>) {
        const options = {...defaultOptions, ...baseOptions}
        return Apollo.useMutation<DeleteAccountMutation, DeleteAccountMutationVariables>(DeleteAccountDocument, options);
      }
export type DeleteAccountMutationHookResult = ReturnType<typeof useDeleteAccountMutation>;
export type DeleteAccountMutationResult = Apollo.MutationResult<DeleteAccountMutation>;
export type DeleteAccountMutationOptions = Apollo.BaseMutationOptions<DeleteAccountMutation, DeleteAccountMutationVariables>;