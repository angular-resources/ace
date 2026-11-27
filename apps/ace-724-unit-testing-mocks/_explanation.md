### Jest mocks

Jest doesn't include an "in the box" tool to make a mocked replacement
for a class to use in testing. We think this might be because Jest's
heritage is from environments where classes aren't mocked very often,
but we don't know for sure.

Yet mocking out a class, like an Angular service is extremely common
in Angular testing, so we've added on a tool to make it concise and
type safe. We've chosen the `jest-auto-spies` package:

<https://www.npmjs.com/package/jest-auto-spies>
