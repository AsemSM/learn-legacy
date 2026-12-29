/* db-store: chapter 8 numbers (STE) and figures (STF). Draws with db-kit, which must be listed before it in course.json.
   A figure and an engine rule may share a name: the figure is API.tree, the rule is API.calc.tree. */
API={calc:STE,DATA:STE.DATA};
Object.keys(STF).forEach(function(k){API[k]=STF[k]});
