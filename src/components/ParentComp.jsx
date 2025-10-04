import React,{ Component } from 'react';
import PureComp from './PureComp';
import RegComp from './RegComp';

class ParentComp extends Component{
    constructor(props){
        super(props)

        this.state={
            name:"SimpleLearn"
        }
    }
    componentDidMount(){
        setInterval(()=>{
            this.setState({
                name:"SimpleLearn"
            })
        },3000)
    }
    render(){
        console.log("parent component render")
        return <div>
            I'm the parent 
            <RegComp name={this.state.name}/>
            <PureComp name={this.state.name}/>
        </div>
    }
}
export default ParentComp