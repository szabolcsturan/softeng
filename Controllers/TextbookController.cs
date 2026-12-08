using gyakzh1.Models;
using Microsoft.AspNetCore.Mvc;
using gyakzh1.Models;

namespace gyakzh1.Controllers;

[Route("api/textbook")]
[ApiController]
public class TextbookController : ControllerBase
{
    // Teljes tábla -> 3p
    [HttpGet]
    public IActionResult GetAll()
    {
        using var ctx = new TextbookSupportContext();
        return Ok(ctx.Textbooks.ToList());
    }

    // Egy választható rekord (1/2) -> 2p
    [HttpGet("{id}")]
    public IActionResult Get(int id)
    {
        using var ctx = new TextbookSupportContext();
        var t = ctx.Textbooks.Find(id);
        if (t == null) return NotFound();
        return Ok(t);
    }

    // Módosítás (1/2) -> 3p
    [HttpPut("{id}")]
    public IActionResult Put(int id, [FromBody] Textbook uj)
    {
        using var ctx = new TextbookSupportContext();
        var t = ctx.Textbooks.Find(id);
        if (t == null) return NotFound();
        t.Title = uj.Title;
        t.Price = uj.Price;
        ctx.SaveChanges();
        return Ok(t);
    }
}