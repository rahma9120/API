
(function getapi(){

    var xhttp = new XMLHttpRequest;
    xhttp.onreadystatechange = function (){
        if (this.readyState == 4 && this.status == 200){
            var result = this.responseText;
            var rahma = JSON.parse(result);     // convert string to json
            var myText = "";
          for(var i=0; i<rahma.length; i++){
              var cartoona = `
                              <div class="col-md-4 text-center mb-4">
                                  <img src ="${rahma[i].images[0]}" class='img-fluid' style="height:350px">
                                  <h4>${rahma[i].title}</h4>
                                  <h6>${rahma[i].id}</h6>
                                  <h6>${rahma[i].price}$</h6>
                              </div>
                             `;
                 myText = myText + cartoona;      

          }
           

                document.querySelector(".test").innerHTML = myText;

        }
    }

    xhttp.open("GET","https://api.escuelajs.co/api/v1/products",true);
    xhttp.send();

})();
