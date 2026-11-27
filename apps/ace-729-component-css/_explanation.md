## Component styling

### Scoped CSS

Each component uses a different style technique.

```
styles: '' (could be [])
styleUrl: '' (could be styleUrls: [])
styles tags
```

### ViewEncapsulation

Use the last (third.ts) component to use the different
ViewEncapsulation modes and demonstrate the different side effects.

```
@Component({
  encapsulation: ViewEncapsulation.Emulated,  // default
  encapsulation: ViewEncapsulation.None       // Global
})
```

Developer Guide - Styling components:
<https://angular.dev/guide/components/styling>

### Targeting the component itself

You can use the :host selector to target styles to apply to the
component itself, as it is an HTML element. It is often necessary to
apply a display style as well, to make this element behave as you
would expect. By default it does not behave like a DIV.
