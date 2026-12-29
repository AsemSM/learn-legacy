# Lecture-04-Principle of Class Design


## Slide 1
SWE 316 – Software Design & Architecture
Principles of Class Design – I 
1

## Slide 2
Objectives
To introduce and understand some principles of class design (SOLID)
Single-Responsibility Principle
Open Closed Principle 
Liskov Substitution Principle 
Interface Segregation Principle
Dependency Inversion Principle 
2/23

## Slide 3
Single-responsibility Principle
3
3/23

## Slide 4
Single-responsibility Principle
In other words, in a well-designed application, each class should have only one single responsibility. 
Responsibility is used in the sense of having only one reason to change. 
4/23

## Slide 5
Single-responsibility Principle
When a class handles more than one responsibility, any changes made to the functionalities might affect others.
This is bad enough if you have a smaller app but can become a nightmare when you work with complex software.  
By making sure that each module encapsulates only one responsibility, you can save a lot of testing time and create a more maintainable software.
5
5/23

## Slide 6
[picture]
Example: Book Store
6
[picture]
6/23

## Slide 7
[picture]
Example: Book Store
7
[picture]
7/23

## Slide 8
[picture]
Example: Book Store
8
[picture]
[picture]
[picture]
[picture]
8/23

## Slide 9
[picture]
Example: Book Store
9
[picture]
[picture]
[picture]
[picture]
9/23

## Slide 10
Single-responsibility Principle
The code violates the single responsibility principle, 
The book class has two responsibilities. 
First, it sets the data related to the book (title and author). 
Second, it searches for the book in the inventory. 
10
10/23

## Slide 11
[picture]
Single-responsibility Principle
To apply the Single Responsibility Principle, we need to decouple the two responsibilities.
11
[picture]
[picture]
11/23

## Slide 12
Single-responsibility Principle
12
Book
title : String
author : String
getTitle(): String
getAuthor(): String
:String
:Boolean
:Date
:Integer
= “New Product”
= FALSE
BookCollection
Books : List<Book>
searchBook(): Book
12/23

## Slide 13
Open-Closed Principle
13
13/23

## Slide 14
Open Closed Principle
So, you should be able to extend your existing code using OOP features like inheritance via subclasses and interfaces. 
However, you should never modify classes, interfaces, and other code units that already exist (especially if you use them in production), as it can lead to unexpected behavior. 
If you add a new feature by extending your code rather than modifying it, you minimize the risk of failure as much as possible. 
14/23

## Slide 15
Open Closed Principle
Now, the store wants to hand out cookbooks at a discount price during holiday season. 
15
[picture]
[picture]
[picture]
15/23

## Slide 16
Open Closed Principle
This code works fine until the store management informs us that their cookbook discount sales were so successful that they want to extend it. 
To add the new feature, we create a new BiographyDiscount class: 
16
[picture]
[picture]
16/23

## Slide 17
Open Closed Principle
To process the new type of discount, we need to add the new functionality to the DiscountManager class as well: 
17
[picture]
Everything in Java inherit from ‘Object’ 
17/23

## Slide 18
Open Closed Principle
Although the code works properly, it might add new vulnerabilities to the application. 
We don’t know how the new addition would interact with other parts of the code that depend on the DiscountManager class. 
In a real-word application, this would mean that we need to test and deploy our entire app again. 
18
18/23

## Slide 19
Open Closed Principle
We can add an extra layer of abstraction that represent all types of discounts. 
Let’s create a new interface called BookDiscount that the CookDiscount and BiographyDiscount classes will implement. 
19
19/23

## Slide 20
Open Closed Principle
20
[picture]
[picture]
[picture]
[picture]
[picture]
[picture]
BookDiscount
<<interface>>
CookbookDiscount
BiographyDiscount
20/23

## Slide 21
Open Closed Principle
Now, DiscountManager can refer to the BookDiscount interface instead of the concreate classes. 
21
[picture]
[picture]
21/23

## Slide 22
Open Closed Principle
We can now add the new CookbookDiscount class without modifying the existing code base. 
In future, we can also extend our app with other discount types. 
22
BookDiscount
<<interface>>
CookbookDiscount
BiographyDiscount
xDiscount
yDiscount
22/23

## Slide 23
Summary 
Principles of class design (SOLID)
Single-responsibility Principle
Open Closed Principle 
[picture]
[picture]
23/23
Liskov Substitution Principle 
Interface Segregation Principle
Dependency Inversion Principle 