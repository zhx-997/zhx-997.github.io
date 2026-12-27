"""Rebuild the small vector diagrams for the project index with matplotlib."""
from pathlib import Path
from math import sin,cos,pi
import matplotlib as mpl
mpl.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Circle
out=Path(__file__).resolve().parents[1]/'figures'
out.mkdir(exist_ok=True)
mpl.rcParams.update({'font.family':'DejaVu Sans','svg.fonttype':'none','svg.hashsalt':'tongji'})
ink='#214464'
blue='#22639a'
teal='#127973'
red='#aa5331'
line='#bed0df'
dark='#17334f'
def canvas():
    fig=plt.figure(figsize=(5,3),dpi=72,facecolor='#f5f9fc')
    ax=fig.add_axes([0,0,1,1])
    ax.set_xlim(0,360); ax.set_ylim(216,0)
    ax.set_aspect('equal')
    ax.axis('off')
    return ax
def label(x,y,t,c=ink,s=12,ha='center',weight='normal'):
    ax.text(x,y,t,fontsize=s,va='center',ha=ha,color=c,fontweight=weight,zorder=5)
def box(x,y,w,h,fill,stroke,t='',txt=dark,r=3,s=11):
    ax.add_patch(FancyBboxPatch((x,y),w,h,boxstyle=f'round,pad=0,rounding_size={r}',facecolor=fill,edgecolor=stroke,linewidth=.95,zorder=3))
    if t: label(x+w/2,y+h/2,t,txt,s,weight='bold')
def save(name):
    plt.savefig(out/(name+'.svg'),format='svg',metadata={'Date':None})
    plt.close()
# Three consecutive instructions in steady state. M1 requests, M2 receives.
ax=canvas()
for k in range(10):
    x=28+k*33.8
    ax.plot([x,x],[41,181],lw=.8,color=line,ls=(0,(2.2,2.4)))
    if k<9: ax.plot([x,x,x+16.9,x+16.9,x+33.8],[39,26,26,39,39],color=ink,lw=1.4)
for row in range(4):
    for col,stage in enumerate(['IF','ID','EX','M1','M2','WB']):
        x=30+(row+col)*33.8
        y=56+row*32
        fill,edge,tx=[('#e3eef8','#94b6d2',blue),('#ccdfef','#87adcb',blue),('#326da1','#326da1','white'),('#17847c',teal,'white'),('#cdece7','#75b5ac',teal),('#f6e8da','#ddad85','#8b492b')][col]
        box(x,y,29.8,26,fill,edge,stage,tx,2,11.7)
ax.annotate('',(329,194),(29,194),arrowprops={'arrowstyle':'->','color':ink,'lw':1.1})
save('riscv')
# 24 tasks. Source: server5-10user, analysis/stream72/README.md.
ax=canvas()
for j in range(5):
    x=38+71*j
    ax.plot([x,x],[26,175],color=line,lw=.9,ls=(0,(2.4,2.6)))
    label(x,190,f'{j*1000:,}',ink,11)
for y,name,val,color in [(47,'4 × 16    Serial',2297.81,'#63879f'),(95,'4 × 16    Prefetch',3405.09,teal),(143,'8 × 16    Prefetch',3568.89,blue)]:
    label(38,y-11,name,ink,12,'left',weight='bold')
    box(38,y+1,71*val/1000,21,color,color,r=1.5)
    label(38+71*val/1000-7,y+12,f'{val:,.2f}','white',11,'right','bold')
label(322,19,'FC1 / s',dark,11.5,'right','bold')
ax.plot([38,322],[175,175],color=ink,lw=1)
save('kwt')
# With two groups, the number of student branches is independent of teacher count.
ax=canvas()
for x,title in [(62,'Teachers'),(180,'Targets'),(299,'Student')]:
    label(x,27,title,dark,13,weight='bold')
for y in [66,119,172]:
    for z in [66,119,172]:
        ax.annotate('',(137,z),(95,y),arrowprops={'arrowstyle':'-|>','mutation_scale':9,'color':'#8aa5bc','lw':.9})
    ax.annotate('',(224,y),(265,y),arrowprops={'arrowstyle':'-|>','mutation_scale':12,'color':ink,'lw':1.2})
for i,(y,n) in enumerate(zip((66,119,172),('Small','Tiny','PanDerm'))):
    box(23,y-16,74,32,'#e0edf9','#7da5ce',n,blue,s=11.7)
    c=[ink,teal,red][i]
    box(139,y-16,82,32,c,c,['Mean','Group 1','Group 2'][i],'white',s=11.6)
    box(264,y-16,72,32,'white',c,['Shared','Head 1','Head 2'][i],c,s=11.6)
save('distillation-thumb')
# Seven detection sites, r=1200 m in an 1800 m disk. Each receiver covers 1000 m.
ax=canvas()
ax.set_xlim(-3600,3600);ax.set_ylim(-2160,2160)
def circle(x,y,r,ec,fc,ls='-',lw=1.1):
    ax.add_patch(Circle((x,y),r,ec=ec,fc=fc,ls=ls,lw=lw))
def dot(x,y,c):
    ax.plot(x,y,'o',ms=7,mec='white',mew=1.1,mfc=c,zorder=4)
pts=[(1200*cos(i*pi/3),1200*sin(i*pi/3)) for i in range(6)]
origin=-650
for x,y in pts+[(0,0)]: circle(x+origin,y,1000,'#adc9de','#247dbc09','--',.85)
circle(origin,0,1800,blue,'none',lw=1.65)
xs,ys=zip(*(pts+[pts[0]]))
ax.plot([x+origin for x in xs],ys,lw=1.3,color=teal)
for x,y in pts+[(0,0)]: dot(x+origin,y,teal)
goal=(origin+1800*cos(pi/6),-900)
for i in [0,5]:
    x,y=pts[i]
    ax.plot([x+origin,goal[0]],[y,goal[1]],lw=1.7,c=red)
dot(*goal,red)
ax.annotate('968.9 m',goal,(1660,-1100),fontsize=12,weight='bold',color=red,arrowprops={'arrowstyle':'-','color':red})
ax.plot([origin,origin-1800],[0,0],color=blue,lw=1.2)
label(-1550,220,'1,800 m',blue,11.2,weight='bold')
save('modeling')
