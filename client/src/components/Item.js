import React, { Component } from 'react'
import { Button } from 'react-bootstrap'

export class Item extends Component {
  render() {
    return (
      <div className='item'> 
        <img src={this.props.item.img} alt='*' ></img>
        <h2>{this.props.item.title} </h2>
        <p> {this.props.item.description} </p>

        <Button variant='secondary' className='reduct' />
      </div>
    )
  }
}

export default Item

