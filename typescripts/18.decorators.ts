// 1. Decoradores de clase.
function Repository() {
    return function (target: Function) {
        target.prototype.users = [];

        target.prototype.create = function (entity: object) {
            target.prototype.users.push(entity);
        };
    };
}

export interface UserRepository {
    users: any[];
    create(entity: object): void;
}

@Repository()
export class UserRepository {
    // ...
}

const user = new UserRepository();

user.create({ name: "tehbug404" });
user.create({ name: "Jose" });
user.create({ name: "Ivan" });

// console.log(user.users);

// 2. Decoradores de Metodo.
// const ul = document.createElement("ul");

// const users = [
//     {
//         name: "Ivan"
//     },
//     {
//         name: "Jose"
//     },
//     {
//         name: "Carlos"
//     }
// ];

// function Confirm(message: string) {
//     return function (
//         target: Object,
//         key: string | symbol,
//         descriptor: PropertyDescriptor
//     ) {
//         const original = descriptor.value;

//         descriptor.value = function (...args: any[]) {
//             if (window.confirm(message)) {
//                 return original.apply(this, args);
//             }

//             return null;
//         };
//     };
// }

// export class UI {
//     @Confirm("Este elemento sera eliminado ¿Estas seguro?")
//     removeElement(element: HTMLElement) {
//         element.remove();
//     }
// }

// const ui = new UI();

// users.forEach((user) => {
//     const li = document.createElement("li");

//     li.addEventListener("click", () => {
//         ui.removeElement(li);
//     });

//     li.textContent = user.name;

//     ul.appendChild(li);
// });

// document.body.appendChild(ul);

// 3. Decoradores de propiedades.
function Capitalize() {
    return function (target: any, key: string | symbol) {
        let value = target[key];

        const getter = function () {
            return value;
        };

        function capitalize(word: string) {
            return word[0].toUpperCase() + word.slice(1);
        }

        const setter = function (data: string) {
            console.log(capitalize(data));
            value = capitalize(data);
        };

        Object.defineProperty(target, key, {
            get: getter,
            set: setter,
            enumerable: true,
            configurable: true
        });
    };
}

export class Post {
    @Capitalize()
    title: string = "juan";
}

const post = new Post();

console.log(post.title);
