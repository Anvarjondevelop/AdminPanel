import styled from "styled-components";

export const HeaderWrap = styled.div`
  display: flex;
  flex-direction: column;

  p {
    font-size: small;
  }
`;

export const MainText = styled.div`
  margin-left: 12px;
`;

export const NavWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  select {
    padding: 7px;
  }
  div {
    display: flex;
    gap: 10px;
  }
  .paragraph {
    display: flex;
    justify-content: center;
    align-items: center;
    h6 {
      font-size: 10px;
    }
  }
`;
export const MainWrapper = styled.div`
  width: 320px;
  height: 300px;
  margin: 20px auto;
  padding: 20px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.25);
`;

export const MainWrapperTopContext = styled.div`
  display: flex;
  justify-content: space-between;
`;
export const MainWrapperText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;
export const BottomMainContext = styled.div`
  display: flex;
  justify-content: space-between;
`;
export const MainLineContainer = styled.div`
  display: flex;
`;
export const Statictics = styled.div`
  display: flex;
  justify-content: space-around;
`;

export const Div = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  width: 250px;
  height: 120px;
  margin: 20px auto;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.25);
`;
export const DivContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;
`;
