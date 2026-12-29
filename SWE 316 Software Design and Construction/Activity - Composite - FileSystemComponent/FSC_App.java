import java.util.ArrayList;
import java.util.List;
import java.util.*;
public class FSC_App {
    public static void main(String[] args) {
        List<FileSystemComponent> items = new ArrayList<>();
        Random r = new Random();

        for (int i = 1; i <= 10; i++) {
            if (r.nextBoolean())
                items.add(new File("File" + i));
            else
                items.add(new Folder("Folder" + i));
        }
		
		for (FileSystemComponent item : items) {
			item.display();
		}
		
		System.out.println("=====================================");
        for (FileSystemComponent item : items) {
            if (item instanceof Folder)
                item.add(new File("readme.txt"));
        }
		for (FileSystemComponent item : items) {
			item.display();
		}
		
    }
}