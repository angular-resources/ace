# Instructor Notes

## NgRx Selectors

Brandon Roberts has a good blog post about the [power of
selectors](https://dev.to/brandontroberts/maximizing-and-simplifying-component-views-with-ngrx-selectors-286j).

## Custom memoization

Implementing your own memoization strategy isn't necessary very often,
but it is possible. If a student asks, a resource to give them is Alex
Okrushko's talk [NgRx: Selectors are more powerful than you
think](https://www.youtube.com/watch?v=E7GKnjGCXzU).

---

Note: The workshop instructions and documentation links for the old
ngrx-101-ngrx-store and ngrx-102-ngrx-store-selectors steps are
preserved below, in case we bring them (or something like them) back.

---

Workshop instructions from the old ngrx-101-ngrx-store step:

> At this point, we have learned how to put global state into the store,
> but we don't know how to do this for state in a lazily-loaded feature.
> The only state the application holds globally is the configuration. We
> will move that into NgRx; the authors and articles will come in a
> later workshop.
>
> We will apply the lessons from the ngrx101 demo app (the fruit picker)
> to the ngrx100 demo app.
>
> 1. Create a file at `src/app/reducers/index.ts` and add an action to
>    update the blog title.
> 2. In the same file, create the `AppState` interface. It should have this
>    body: `{ title: string; }`
> 3. Create a reducer that manages the blog title
> 4. Provide the reducer to your application main.ts
> 5. Update the components to use NgRx for this information, both
>    dispatching the change to the title and selecting the current title
>    value.
> 6. Remove ConfigService
>
> ## Notes
>
> 1. We have the dependencies in the abc.zip file already set up, but if
>    you were doing this on a new app, you would have to add the
>    appropriate ngrx dependencies. The easiest way is this CLI
>    schematic (within the `apps/ngrx/100-workshop` directory):
>    `npx ng add @ngrx/store --minimal false`. In addition to setting up the
>    dependencies, this updates `main.ts` and creates the initial
>    files.
> 2. We have dev-tools already installed in the abc.zip file, but you
>    would need to add it separately to a new app in order to use the
>    [Redux Dev Tools][devtools] Chrome extension:
>    `npx ng add @ngrx/store-devtools`.
>
> [devtools]: https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd?hl=en

Workshop instructions from the old ngrx-102-ngrx-store-selectors step:

> We will add memoized selectors to access our blog title state.
>
> 1. Having the title state live directly on `AppState` is simple, but
>    it doesn't scale well. Move the title string into a new
>    `ConfigState` interface (it can stay in the same file), and change
>    `AppState` to own a `config` property instead of the `title`
>    property.
> 2. Change the `titleReducer` to a `configReducer`, which will involve
>    changing the initial state and changing what is in the
>    `ActionReducerMap`.
> 3. Use `createFeatureSelector` to select the `config` branch.
> 4. Use `createSelector` to select the `title` from the `config` branch.
> 5. Update `app.component.ts` and `article-list.component.ts` to
>    use the new memoized selector.

Documentation link from Workshop instructions from the old
ngrx-102-ngrx-store-selectors step:

> [NgRx Selectors](https://ngrx.io/guide/store/selectors)
