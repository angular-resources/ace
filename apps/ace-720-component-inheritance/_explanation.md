## Component Inheritance

### Reusing code with a different template

Component Inheritance was introduced in Angular 2.3 While it may be a feature
now supported by the framework we should be cautious to warn students of its use.
There are a few good use cases for this feature that help component library authors.
We should encourage students to rather then rely on Component Inheritance
use well defined small components that compose our UI.

This example we have a complex data view component with the same Inputs and Outputs.
We use Component Inheritance to easily allow different template views
to display the same data.
