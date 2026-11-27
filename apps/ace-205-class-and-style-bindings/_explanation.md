## Class and style bindings

### [class.x] bindings

```
[class.fat-border]="n > 7"
```

This means put the class on the element IFF expression is truthy

This is a shortcut built in to Angular; not a DOM property.

### [style.y] bindings

```
[style.width.px]
```

This is also an Angularism, not a bare DOM property.

### [ngClass] for more complex class selection
