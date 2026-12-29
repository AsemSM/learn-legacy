import { sayHello, sayHi } from "./hello.js";
import sayGoodbye from "./goodbye.js";
import bye2 from "./goodbye.js";
sayHello(); sayHi(); sayGoodbye(); console.log("renamed default works:", bye2 === sayGoodbye);
