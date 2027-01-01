from flask import Flask, render_template, abort
from data.posts import posts
from data.products import products

app = Flask(__name__)

# --- Homepage ---
@app.route("/")
def home():
    sorted_posts = sorted(posts, key=lambda p: p["date"], reverse=True)
    return render_template("index.html", posts=sorted_posts)

# --- Individual post page ---
@app.route("/posts/<slug>")
def post_page(slug):
    post = next((p for p in posts if p["slug"] == slug), None)
    if post is None:
        abort(404)

    # Match affiliate products referenced by this post
    product_ids = post.get("product_ids", [])
    matched_products = []
    for pid in product_ids:
        if pid in products:
            matched_products.append({"id": pid, **products[pid]})

    return render_template(
        "post.html",
        post=post,
        products=matched_products,
    )

# --- Error pages ---
@app.errorhandler(404)
def not_found(e):
    return render_template("404.html"), 404


if __name__ == "__main__":
    app.run(debug=True)