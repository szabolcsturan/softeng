using gyakzh1.Models;
using Microsoft.AspNetCore.Mvc;
using gyakzh1.Models;

namespace gyakzh1.Controllers;

[Route("api/student")]
[ApiController]
public class StudentController : ControllerBase
{
    // Összes diák (kényelmi végpont, hogy lásd az ID-kat)
    [HttpGet]
    public IActionResult GetAll()
    {
        using var ctx = new TextbookSupportContext();
        return Ok(ctx.Students.ToList());
    }

    // Egy választható rekord (2/2) -> 2p
    [HttpGet("{id}")]
    public IActionResult Get(int id)
    {
        using var ctx = new TextbookSupportContext();
        var s = ctx.Students.Find(id);
        if (s == null) return NotFound();
        return Ok(s);
    }

    // Módosítás (2/2) -> 3p
    [HttpPut("{id}")]
    public IActionResult Put(int id, [FromBody] Student uj)
    {
        using var ctx = new TextbookSupportContext();
        var s = ctx.Students.Find(id);
        if (s == null) return NotFound();
        s.Name = uj.Name;
        s.Neptun = uj.Neptun;
        ctx.SaveChanges();
        return Ok(s);
    }
}
