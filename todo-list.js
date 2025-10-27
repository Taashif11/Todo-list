const TodoList = [
    {
        work:'read a book' , 
    duedate:'06-08-2025'
    },
    {
        work:'grocery shopping',
        duedate: '07-08-2025'
    }
];

RenderTododList();

function RenderTododList(){
    let TodoListhtml = '';

    TodoList.forEach(
        function (todoObject , index){
           

        const {work , duedate} = todoObject;

        const html = 
        `<div>${work}</div>

         <div>${duedate}</div>

        <button 
        class="delete-todo-button
        js-delete-todo-button">
        delete
        </button>
        `;
        TodoListhtml += html;
        }

    )

    

    document.querySelector('.js-todo-list').innerHTML = TodoListhtml;


    document.querySelectorAll('.js-delete-todo-button').forEach((deleteButton, index) => {
        deleteButton.addEventListener('click',() => {
             TodoList.splice(index,1);
        RenderTododList();
        });
     });
}



document.querySelector('.js-add-todo-button').addEventListener('click',
    () => {
        addTodo();
    }
);


function addTodo(){
const inputElement = document.querySelector('.js-name-input');

const dateInputelement = document.querySelector('.js-duedate-input');

const work = inputElement.value;

const duedate = dateInputelement.value;

 TodoList.push({
   /*
    name : name,
    dueDate : dateDate
    */
   work,duedate
});

inputElement.value = '';

RenderTododList();

}