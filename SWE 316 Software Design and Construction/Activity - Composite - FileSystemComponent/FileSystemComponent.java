import java.util.ArrayList;
import java.util.List;

abstract class FileSystemComponent {
    private String name;
	FileSystemComponent(String name) {
        this.name = name;
    }
	public String getName() {
        return name;
    }

	public void add(FileSystemComponent child) {
        throw new UnsupportedOperationException(
            "This component cannot contain children");
    }

    public void remove(FileSystemComponent child) {
        throw new UnsupportedOperationException(
            "This component cannot contain children");
    }
    public abstract void display();
}
