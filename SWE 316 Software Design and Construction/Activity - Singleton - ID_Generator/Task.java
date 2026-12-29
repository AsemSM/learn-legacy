public class Task {

    private int id;

    public Task() {
        IDGenerator generator = IDGenerator.getInstance();
        id = generator.getNextID();
    }

    public int getID() {
        return id;
    }
}