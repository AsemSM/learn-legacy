import java.util.ArrayList;
import java.util.List;

class Folder extends FileSystemComponent {
    private final List<FileSystemComponent> children =
        new ArrayList<>();

    Folder(String name) {
        super(name);
    }

    @Override
    public void add(FileSystemComponent child) {
        children.add(child);
    }

    @Override
    public void remove(FileSystemComponent child) {
        children.remove(child);
    }

    @Override
    public void display() {
        System.out.println("Folder: " + getName());
        for (FileSystemComponent child : children) {
            child.display();
        }
    }
}
