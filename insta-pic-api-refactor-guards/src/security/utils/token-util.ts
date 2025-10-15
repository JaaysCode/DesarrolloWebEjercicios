export function getToken(token: string) {
    let auxToken = token.split(" ");
    if(auxToken.length > 1){
      return auxToken[1];
    }
    return token;
  }