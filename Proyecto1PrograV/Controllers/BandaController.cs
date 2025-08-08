using Microsoft.Ajax.Utilities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Proyecto1PrograV.Models;
using System.Data.Entity.Core.Objects;


namespace Proyecto1PrograV.Controllers
{
    public class BandaController : Controller
    {
    
        public ActionResult Inicio()
        {
            return View();
        }



        public ActionResult Sesion()
        {
            return View();
        }



        public ActionResult Dashboard()
        {
            if (Session["AUTENTICADO"] != null)
            {

                if (Session["AUTENTICADO"].ToString() == "SI")
                {
                    return View();
                }
                else
                {
                    return RedirectToAction("Sesion");
                }
            }
            else
            {
                return RedirectToAction("Sesion");
            } 
        }




        public JsonResult VerificarUsuario(string usuario, string password)
        {
            DB_ConciertosEntities conexion = new DB_ConciertosEntities();
            ObjectParameter Resultado = new ObjectParameter("Resultado", typeof(int));

            conexion.pr_Autenticar(usuario, password, Resultado);

            if ((int)Resultado.Value == 1)
            {
                Session["AUTENTICADO"] = "SI";
                return Json(new { Estado = "OK" });
            }
            else
            {
                Session["AUTENTICADO"] = "NO";
                return Json(new { Estado = "Fallido" });
            }

        }




        public JsonResult CerrarSesion()
        {
            Session.Abandon();
            return Json(new { Estado = "OK" });
        }





        public JsonResult CrearConcierto(string nombre_del_Artista, string genero , DateTime fecha, TimeSpan hora, string pais, string localizacion)
        {
            //Conectar base de datos
            DB_ConciertosEntities conexion = new DB_ConciertosEntities();
            ObjectParameter Resultado = new ObjectParameter("Resultado", typeof(int));
            conexion.pr_InsertarConcierto(nombre_del_Artista, genero, fecha, hora, pais, localizacion,Resultado);


            if ((int)Resultado.Value == 0)
            {
                return Json(new { Estado = "Creación de Concierto Exitosa" });
            }
            else
            {
                return Json(new { Estado = "Falló la creación del concierto" });
            }

        }





        [HttpGet]
        public JsonResult ConsultarConciertos()
        {
            //Conectar base de datos
            DB_ConciertosEntities conexion = new DB_ConciertosEntities();

            var datasetConciertos = conexion.pr_ConsultarConciertos();
            //Devolver resultado
            return Json(new { Lista = datasetConciertos }, JsonRequestBehavior.AllowGet);



        }















    }//Fin public class
}//Fin namespace