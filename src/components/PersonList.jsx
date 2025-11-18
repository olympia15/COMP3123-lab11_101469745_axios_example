import React, { Component } from 'react'
import axios from 'axios'
import './PersonList.css'

export default class PersonList extends Component {
    // Define state default values
    state = {
        persons: []
    }
 
    // Component Lifecycle Callback
    componentDidMount() {
        axios.get('https://randomuser.me/api/?results=10')
        .then(res => {
            console.log(res.data);
            const persons = res.data.results;
            this.setState({ persons });
        })
        .catch(error => {
            console.error('There was an error fetching the persons!', error);
        });
    }

    render() {
        return (
            <div className="container">
                <h1 className="header">Person List</h1>
                <div className="card-container">
                    {this.state.persons.map((person, index) => (
                        <div className="card" key={person.login.uuid}>
                            <div className="card-header">
                                <span className="user-id">
                                    {person.name.first} {person.name.last} - {person.login.uuid}
                                </span>
                            </div>
                            
                            <div className="card-body">
                                <div className="info-row">
                                    <span className="label">User Name:</span>
                                    <span className="value">{person.login.username}</span>
                                </div>
                                
                                <div className="info-row">
                                    <span className="label">Gender:</span>
                                    <span className="value">{person.gender.toUpperCase()}</span>
                                </div>
                                
                                <div className="info-row">
                                    <span className="label">Time Zone Description:</span>
                                    <span className="value">{person.location.timezone.description}</span>
                                </div>
                                
                                <div className="info-row">
                                    <span className="label">Address:</span>
                                    <span className="value">
                                        {person.location.street.number} {person.location.street.name}, 
                                        {person.location.city}, {person.location.state}, 
                                        {person.location.country} - {person.location.postcode}
                                    </span>
                                </div>
                                
                                <div className="info-row">
                                    <span className="label">Email:</span>
                                    <span className="value">{person.email}</span>
                                </div>
                                
                                <div className="info-row">
                                    <span className="label">Birth Date and Age:</span>
                                    <span className="value">
                                        {new Date(person.dob.date).toLocaleDateString()} ({person.dob.age})
                                    </span>
                                </div>
                                
                                <div className="info-row">
                                    <span className="label">Register Date:</span>
                                    <span className="value">
                                        {new Date(person.registered.date).toLocaleDateString()}
                                    </span>
                                </div>
                                
                                <div className="info-row">
                                    <span className="label">Phone:</span>
                                    <span className="value">{person.phone}</span>
                                </div>
                                
                                <div className="info-row">
                                    <span className="label">Cell:</span>
                                    <span className="value">{person.cell}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )
    }
}
