# Computing systems: digital logic, computer organization, assembly, MIPS

Read this before teaching anything in these areas. The general skill still applies; this narrows it.

## The core demand

Teach concept first and go deep. Shallow bullet-heavy coverage of these topics is worse than useless to him, because the whole subject is about what actually happens, not about what things are called.

The target is mental simulation of execution, not syntax recall. He should be able to run the thing in his head. If a lesson leaves him able to recite an instruction format but unable to say what moves where when it runs, the lesson failed.

## Always connect down to the hardware

Never teach an assembly or MIPS instruction as a line of syntax. Every instruction is a request for specific data movement through specific hardware.

For any instruction, make these visible: where the operands come from, what path the data takes, what the ALU does to it, where the result lands, and what changes in the machine state as a result.

Tie the instruction to the datapath stages it passes through. Fetch, decode, operand read, execute, memory, write back. When something in the instruction is unusual, say which stage makes it unusual.

## Trace, do not describe

The default teaching move here is a trace, not a paragraph.

Show register and memory contents before, then step through, then show after. Concrete values, not symbolic ones, on the first pass. Symbolic generalisation comes only after a numeric trace has landed.

When the trace has a surprising step, stop on that step. That is usually the entire lesson.

## For digital logic

Move between abstraction layers explicitly and say which layer you are on: boolean expression, gate-level circuit, timing behaviour, and the block it sits inside.

Derive truth tables and simplifications rather than presenting the finished result. The derivation is the content.

For sequential logic, make the clock edge explicit. Most confusion here is about when a value is captured, not about what the value is.

## Common traps worth naming

Where a rule holds only under a specific addressing mode, word size, endianness, or signedness. State the condition rather than teaching the clean version and letting it break later.

Where the assembly-level view and the hardware-level view genuinely differ, say so instead of smoothing it over. Pseudo-instructions are an example worth flagging when they appear.
