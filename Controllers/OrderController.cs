using gyakzh1.Models;
using Microsoft.AspNetCore.Mvc;
using gyakzh1.Models;

namespace gyakzh1.Controllers;

[Route("api/order")]
[ApiController]
public class OrderController : ControllerBase
{
    // Csak kényelmi végpont (hogy lásd, melyik rendelést törölheted)
    [HttpGet]
    public IActionResult GetAll()
    {
        using var ctx = new TextbookSupportContext();
        return Ok(ctx.Orders.ToList());
    }

    // Új rekord HttpPost-tal -> 5p   (OrderSK IDENTITY, ezért nem kell ID-t adni)
    [HttpPost]
    public IActionResult Post([FromBody] Order o)
    {
        using var ctx = new TextbookSupportContext();
        o.OrderSk = 0;
        ctx.Orders.Add(o);
        ctx.SaveChanges();
        return Ok(o);
    }

    // Törlés -> 3p
    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        using var ctx = new TextbookSupportContext();
        var o = ctx.Orders.Find(id);
        if (o == null) return NotFound();
        ctx.Orders.Remove(o);
        ctx.SaveChanges();
        return Ok();
    }
}
