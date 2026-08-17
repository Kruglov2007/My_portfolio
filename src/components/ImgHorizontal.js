import React from "react"


class HorImg extends React.Component{
  render(){
    return (
      <img className="horizontal" src={this.props.image} alt="Диплом горизонтальный" />
    )
  }
}
export default HorImg