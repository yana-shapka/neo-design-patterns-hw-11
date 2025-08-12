import {AbstractCommand} from './AbstractCommand';
import {TaskList} from '../models/TaskList';
import {Task} from '../models/Task';

export class UpdateTaskCommand extends AbstractCommand {
  private oldTask: Task | undefined;

  constructor(
    private taskList: TaskList,
    private taskId: string,
    private updates: Partial<Task>
  ) {
    super();
  }

  execute(): void {
    if (!this.oldTask) {
      const currentTasks = this.taskList.getAllTasks();
      const currentTask = currentTasks.find(task => task.id === this.taskId);

      if (currentTask) {
        this.oldTask = {...currentTask};
      }
    }

    this.taskList.updateTask(this.taskId, this.updates);
  }

  undo(): void {
    if (this.oldTask) {
      this.taskList.updateTask(this.taskId, this.oldTask);
    }
  }
}
