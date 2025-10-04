import React,{Component} from "react";
class RegComp extends Component{
    render(){
        console.log("Regular componenent render")
        return <div>I'm the regular components{this.props.name}</div>
    }

}

export default RegComp