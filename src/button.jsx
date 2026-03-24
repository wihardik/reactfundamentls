const Button = (props) => {
  const handleclickinsidecomp = () => {
    props.handleChangeMessage();
  };

  return <button onClick={handleclickinsidecomp}>{props.children}</button>;
};

export default Button;
