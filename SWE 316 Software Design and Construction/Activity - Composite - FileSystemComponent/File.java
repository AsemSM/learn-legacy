import java.util.ArrayList;
import java.util.List;

class File extends FileSystemComponent {
	File(String name) {
        super(name);
    }
    @Override
    public void display() {
        System.out.println("File: " + getName());
    }
}

