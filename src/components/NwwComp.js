import React, { Component } from 'react'
import bellA from "./BellA.png";
import bellB from "./BellB.png";

export class NwwComp extends Component {

    constructor(props) {
        super(props)
        this.state={
            message:"subscribe to simpleLearn",
            sub:"Subscribe",
            imageURL:bellA
        }  
    }
        style={
        fontStyle:"italic",
        color:"purple",
       
    };
    Buttonchange=()=>{
        this.setState({
            message:"Hit the bell icon to never miss an update",
            sub:"Subscribed"
        })
    }
    imageChange=()=>{
        this.setState({
            imageURL:bellB,
            message:"Thanku ! Happy Learning"
        })
    }
  render() {
    return (
      <div className="App">
        <h1 style={this.style}>{this.state.message}</h1>
        <button onClick={this.Buttonchange}>{this.state.sub}</button>
        <p/>
        <img style={{width:"30px", height:"30px"}} src={this.state.imageURL} onClick={this.imageChange} alt=""/>

        
      </div>
    )
  }
}

export default NwwComp
