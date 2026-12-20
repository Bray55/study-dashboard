import java.util.UUID;



public class ToDoTask{

private String taskName;

private UUID taskUUID;

private boolean isCompleted;

public String getTaskName(){
    return taskName;
}


public void setTaskName(String taskName){
    this.taskName = taskName;
    
}

public UUID getTaskUUID(){
    return taskUUID;
}

public void setTaskUUID(UUID taskUUID){
    this.taskUUID = taskUUID;
}

public boolean isComplete(){
    return isCompleted;
}

public void setComplete(boolean isCompleted){
    this.isCompleted = isCompleted;
}




public ToDoTask(String taskName, UUID taskUUID, boolean isCompleted){
    setTaskName(taskName);
    setTaskUUID(taskUUID);
    setComplete(isCompleted);
}



}