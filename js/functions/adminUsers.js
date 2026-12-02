console.log("adminUSers.js");
$(document).ready(function () {
  $(document).on("click", ".btnSaveUser", function () {
    var name = $("#name").val();
    var lastname = $("#lastname").val();
    var address = $("#address").val();
    var mail = $("#mail").val();

    $.ajax({
      url: "php/controllers/userController.php",
      method: "POST",
      data: {
        mod: "saveUser",
        name: name,
        lastname: lastname,
        address: address,
        mail: mail,
      },
    })
      .done(function (data) {
        console.log('RAW response:', data); //mensaje crudo
        var data = JSON.parse(data);
        console.log(data);

        if (data.response == true) {
          Swal.fire({
            title: "se registro con exito!",
            icon: "success",
            draggable: true,
            timer: 1500,
          }).then(() => {
            // esto se ejecuta cuando la alerta se cierra (por timer o por clic)
            location.reload();
          });
          console.log(data, "se registro con exito muetra en la consola");
          //location.reload(); 
        } else {
          Swal.fire({
            title: "Error",
            text: "No se pudo registrar el usuario",
            icon: "danger",
          });
        }

        //--- --- ---//
        //--- --- ---//
      })
      .fail(function (message) {
        VanillaToasts.create({
          title: "Error",
          text: "Ocurrió un error, intentelo nuevamente",
          type: "error",
          timeout: 1200,
          positionClass: "topRight",
        });
      });
  });


  $(document).on("click", ".deleteUser", function () {

    const userid = $(this).attr('data-id-user');
    console.log("deleteUser function called",userid);




  });


  $(document).on("click", ".editUser", function () {
    console.log("editUser function called");

  });




});
