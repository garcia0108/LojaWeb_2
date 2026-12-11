using System.ComponentModel.DataAnnotations;

namespace LojaWeb_2.Models
{
    public class MedidasCorporais
    {
        public int Id { get; set; }

        // Cliente ao qual estas medidas pertencem
        public int ClienteId { get; set; }

        public Cliente Cliente { get; set; } = null!;

        // Medidas corporais em centímetros

        [Display(Name = "Pescoço")]
        public decimal Pescoco { get; set; }

        [Display(Name = "Tórax")]
        public decimal Torax { get; set; }

        [Display(Name = "Ombro")]
        public decimal Ombro { get; set; }

        [Display(Name = "Braço")]
        public decimal Braco { get; set; }

        [Display(Name = "Punho")]
        public decimal Punho { get; set; }

        [Display(Name = "Cintura")]
        public decimal Cintura { get; set; }

        [Display(Name = "Quadril")]
        public decimal Quadril { get; set; }

        [Display(Name = "Entrepernas")]
        public decimal Entrepernas { get; set; }
    }
}