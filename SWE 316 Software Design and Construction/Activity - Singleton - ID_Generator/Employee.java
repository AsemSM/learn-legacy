
public class Employee {

    private int id;

    public Employee() {
        IDGenerator generator = IDGenerator.getInstance();
        id = generator.getNextID();
    }

    public int getID() {
        return id;
    }
}
