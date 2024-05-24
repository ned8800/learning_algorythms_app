// import React from 'react';

// class Users extends React.Component {
//     constructor(props) {
//         super(props)
//         this.state = { users: [], }
//     }

//     componentDidMount() {
        
//         fetch('http://127.0.0.1:8000/users')
//             .then(response => response.json())
//             .then((data) => { this.setState( {users: data} );
//         })
//         .catch((error) => {
//             console.log(error);
//         } )

//     }


//     render() {
//         const users = this.state.users;

        
//         return (
//             <div>
//             <h1>users List</h1>
//             <ul>
//                 {users.map((item) => (
//                 <li key={item.id}>{item.name}</li> // Adjust property names based on your data structure
//                 ))}
//             </ul>
//             </div>
//         );

//     }


// }

// export default Users;


import React from 'react';

class Users extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
      loading: true,
    };
  }

  componentDidMount() {
    // Fetch data from an API
    fetch('http://127.0.0.1:8000/users')
      .then((response) => response.json())
      .then((data) => {
        this.setState({ users: data, loading: false });
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        this.setState({ loading: false });
      });
  }

  render() {
    const { users, loading } = this.state;

    if (loading) {
      return <div>Loading...</div>;
    }

    return (
      <div>
        <h1>Users List</h1>
        <ul>
          {users.map((item) => (
            <li key={item.id}>{item.name}</li> // Adjust property names based on your data structure
          ))}
        </ul>
      </div>
    );
  }
}

export default Users;
