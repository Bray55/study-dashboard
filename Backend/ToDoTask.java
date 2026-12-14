public class ToDoTask{

private String taskName;


public String getTaskName(){
    return taskName;
}


public void setTaskName(String taskName){
    this.taskName = taskName;
    
}


public ToDoTask(String taskName){
    setTaskName(taskName);
}

}