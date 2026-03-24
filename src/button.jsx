const Button = (props) => {
  const handleclickinsidecomp = () => {
    props.onclick();
  };

  return <button onClick={handleclickinsidecomp}>{props.children}</button>;
};

export default Button;
