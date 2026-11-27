### Loading data with retry

This step explores and presents a production grade way to load data
from a backend service; it automatically retries failed data loads,
and present status to the user about the progress of data loading.

This is a relatively advanced piece of code in the loader directory,
but it should be within grasp of the more advanced students.

Production grade projects typically need to reinvent code like this if
it is not available already.

https://github.com/angular/angular/issues/10165
