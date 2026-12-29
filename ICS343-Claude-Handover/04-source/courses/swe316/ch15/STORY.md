# Chapter 15 story: the Command pattern

Guiding question: how can a switch (or a button) start an action without knowing which device does the work, or how?

You buy a wall switch. You do not buy "a switch for this one bulb": you buy a generic switch and an electrician wires it to whatever you like. Our first Switch class is the opposite. It holds a Light and calls light.turnOn() and light.turnOff() directly. That works until the same switch must also drive a Fan (start, stop) or a GarageDoor (open, close). The quick fix is a device name and an if-else chain: Switch grows with every device, a typo like "Fan" compiles and silently does nothing, and undo would need yet another chain. Three things went wrong: Switch is tightly coupled to every device, it is not closed for modification, and a request is not a thing: a method call happens and is gone, so there is nothing to store, queue or undo.

The fix is to turn each request into an object. A Command interface has one method, execute(). LightOnCommand holds the Light it controls (the receiver) and its execute() calls light.turnOn(). The Switch keeps two Command fields, up and down, and flipUp() only says up.execute(). The client (main) creates the lamp, the two commands and the switch, and wires them together. Adding a garage door now means two new classes and four client lines; Switch, the devices and the old commands are untouched.

Now the pattern has names. Intent: encapsulate a request as an object, thereby letting you parameterize clients with different requests, queue or log requests, and support undoable operations. Roles: Client (creates the concrete command and sets its receiver), Invoker (stores the command and calls execute()), Command (declares execute()), ConcreteCommand (binds a receiver to an action), Receiver (knows how to do the work). The invoker and the receiver never meet. The collaboration has two phases: set-up first, execution later.

You have used this already: a JButton with an ActionListener. The button is the invoker, ActionListener is the Command interface (actionPerformed is execute), your listener class is the concrete command, and the text field is the receiver.

Because a request is now an object, it can be kept. Undo: each command gets undo() (the opposite action) and the switch keeps a history stack. Some actions need saved state to reverse (FanHighCommand saves prevSpeed), and a stored command pushed twice shares one saved value. A MacroCommand is a command made of commands, undone in reverse order.

The price: many small classes, undo can be hard, and the flow is harder to follow. Next chapter: Template Method, where the steps of an algorithm stay fixed and subclasses fill in some of them.
