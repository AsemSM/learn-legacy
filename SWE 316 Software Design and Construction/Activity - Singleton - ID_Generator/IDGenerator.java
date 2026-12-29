public class IDGenerator {

    private int nextID = 1000;

    // The single instance of IDGenerator
    private static IDGenerator instance;

    // Private constructor prevents other classes from using new IDGenerator()
    private IDGenerator() {
    }

    // Provides access to the single instance
    public static IDGenerator getInstance() {

        if (instance == null) {
            instance = new IDGenerator();
        }

        return instance;
    }

    // Generates the next sequential ID
    public int getNextID() {
        return ++nextID;
    }
}
