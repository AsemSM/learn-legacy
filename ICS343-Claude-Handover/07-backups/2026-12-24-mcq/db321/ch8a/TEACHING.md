# Chapter 8A: how the topics hang together (lead's plan, not shown to students)
One thread carries the chapter: **the database can only move whole blocks, and each block is slow, so every design here is a way to touch fewer blocks.** Each topic ends with the question that the next one answers. The form is chosen per topic.

| Slide | Question it answers | Comes from | Presented as |
|---|---|---|---|
| start | why does one row cost so much? | chapter 7 left clean tables | a waiting time you can compare |
| media | why not keep all in fast memory? | start | trade-off, read the table by asking what each job needs |
| blocks | what travels when I ask for one row? | media: first byte is the slow part | follow one row to memory |
| row-storage | how do rows fill a block? | blocks | arithmetic with leftovers, change the row size |
| large-column | what if one column is huge? | row-storage: big rows waste | broken case, then repaired |
| column-storage | what if a query needs two columns only? | row-storage carries all columns | same query counted both ways |
| heap | where does a new row go? | rows are in blocks, which block? | insert and delete by hand |
| sorted | how to read a range? | heap scatters rows | same range on both tables |
| split | what if the right block is full? | sorted needs a fixed place | press insert |
| hash | can we go to one row directly? | sorted still has to search | compute the place |
| deep | what goes wrong when it grows? | hash with fixed buckets | best case and worst case |
| cluster | what if two tables are always read together? | all structures so far hold one table | rows interleaved |
| choose | which one, then? | four structures | query decides, reasoned pairs |
| index | a table has one order, but queries want many | choose | separate small sorted list |
| dense-sparse | must every row have an entry? | index size | find LAX though it is not listed |
| index-change | what does it cost? | index is a copy | insert PIT |
| scan-or-index | does the database always use it? | index exists | follow the decision, odd cases |
| count-scan | how much faster? | scan-or-index | numbers built from the row up |
| binary | must the whole index be read? | count-scan: 1 second is still long | halving |
