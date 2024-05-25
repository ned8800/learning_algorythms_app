
export const items = [
    { id: 1, title: 'Item 1', description: `Consectetur nostrud officia nostrud aliqua velit ex exercitation aliqua veniam excepteur ipsum minim cillum nulla.` },
    { id: 2, title: 'Item 2', description: `Dolore incididunt nulla id do cillum eu duis cupidatat cupidatat id nulla deserunt aute.` },
    { id: 3, title: 'Item 3', description: `Cillum qui aliquip ullamco officia magna amet anim quis excepteur labore aliquip.` },
];

export const GetArticleByID = (id) => {
    return (
        items.find(item => item.id === parseInt(id))
    );
};
